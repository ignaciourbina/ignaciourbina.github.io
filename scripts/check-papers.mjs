#!/usr/bin/env node
// Checks the Research-page papers against their source manuscripts, using
// papers-ledger.json. For each website PDF it reports whether the text
// original in pdf-sources/ still matches the ledger and whether the source
// build(s) it was made from changed since publication, then lists newer
// manuscript-sized PDFs in each project's watch folders.
//
//   npm run check:papers                               report only
//   npm run check:papers -- --record <id> [<web> ...]  after publishing a new build of
//       paper <id>: store the current hashes, page counts and dates for its files
//       (all of them, or only the named website files)
//
// Needs pdfinfo (poppler) for page counts.

import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..')
const anvil = join(root, '..')
const ledgerPath = join(root, 'papers-ledger.json')
const ledger = JSON.parse(readFileSync(ledgerPath, 'utf8'))

const MIN_BYTES = 150 * 1024 // smaller PDFs are figures, not manuscripts
const MAX_NEWER = 6
const SKIP_DIRS = new Set([
  '.git',
  'node_modules',
  'venv',
  '.venv',
  'literature',
  'figures',
  'diffs',
  'archive',
  '_archive',
  '_legacy',
  '_deprecated',
  '.superseded',
])

const sha256 = (file) => createHash('sha256').update(readFileSync(file)).digest('hex')

function pageCount(file) {
  try {
    const out = execFileSync('pdfinfo', [file], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    })
    return Number(/^Pages:\s+(\d+)/m.exec(out)?.[1]) || null
  } catch {
    return null
  }
}

// Local time with its UTC offset, e.g. 2026-11-22T21:46:42-05:00
function localIso(ms) {
  const d = new Date(ms)
  const pad = (n) => String(Math.abs(n)).padStart(2, '0')
  const off = -d.getTimezoneOffset()
  const sign = off >= 0 ? '+' : '-'
  return (
    `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}` +
    `T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}` +
    `${sign}${pad(Math.trunc(off / 60))}:${pad(off % 60)}`
  )
}

const stamp = (ms) => localIso(ms).slice(0, 16).replace('T', ' ')

function walk(dir, out = []) {
  let entries
  try {
    entries = readdirSync(dir, { withFileTypes: true })
  } catch {
    return out
  }
  for (const entry of entries) {
    if (entry.isSymbolicLink()) continue
    const full = join(dir, entry.name)
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) walk(full, out)
    } else if (entry.name.toLowerCase().endsWith('.pdf')) {
      out.push(full)
    }
  }
  return out
}

function record(id, only) {
  const paper = ledger.papers.find((p) => p.id === id)
  if (!paper) {
    console.error(`No paper "${id}". Ids: ${ledger.papers.map((p) => p.id).join(', ')}`)
    process.exit(1)
  }
  const project = join(anvil, paper.project)
  const today = localIso(Date.now()).slice(0, 10)
  for (const file of paper.files) {
    if (only.length && !only.includes(file.web)) continue
    const textOriginal = join(root, 'pdf-sources', file.web)
    const sources = file.sources.map((s) => join(project, s))
    const missing = sources.filter((s) => !existsSync(s))
    if (missing.length) {
      console.error(
        `${file.web}: source not found: ${missing.map((s) => relative(project, s)).join(', ')}`
      )
      process.exit(1)
    }
    file.sha256 = existsSync(textOriginal) ? sha256(textOriginal) : null
    file.pages = pageCount(
      existsSync(textOriginal) ? textOriginal : join(root, 'public', 'files', file.web)
    )
    file.sourceSha256 = sources.map(sha256)
    file.sourceBuilt = localIso(Math.max(...sources.map((s) => statSync(s).mtimeMs)))
    file.published = today
    console.log(
      `recorded ${file.web}: ${file.pages} pp, source built ${stamp(Date.parse(file.sourceBuilt))}`
    )
  }
  writeFileSync(ledgerPath, JSON.stringify(ledger, null, 2) + '\n')
  // Prettier keeps short arrays on one line, so a record changes only the fields it sets
  try {
    execFileSync(join(root, 'node_modules', '.bin', 'prettier'), ['--write', ledgerPath], {
      stdio: 'ignore',
    })
  } catch {
    // without node_modules the file stays valid JSON, just more spread out
  }
}

function check() {
  const flagged = []
  for (const paper of ledger.papers) {
    const project = join(anvil, paper.project)
    const lines = []
    let attention = false
    const sourcePaths = new Set()
    let builtUpTo = 0

    for (const file of paper.files) {
      const problems = []
      if (!existsSync(join(root, 'public', 'files', file.web)))
        problems.push('missing from public/files/')
      const textOriginal = join(root, 'pdf-sources', file.web)
      if (file.sha256) {
        if (!existsSync(textOriginal)) problems.push('text original missing from pdf-sources/')
        else if (sha256(textOriginal) !== file.sha256)
          problems.push('pdf-sources/ copy differs from the ledger')
      }
      const sourceStates = file.sources.map((src, i) => {
        const full = join(project, src)
        sourcePaths.add(full)
        if (!existsSync(full)) return `source missing: ${src}`
        if (sha256(full) !== file.sourceSha256[i])
          return `source REBUILT ${stamp(statSync(full).mtimeMs)}: ${src}`
        return null
      })
      const changed = sourceStates.filter(Boolean)
      if (problems.length || changed.length) attention = true
      builtUpTo = Math.max(builtUpTo, Date.parse(file.sourceBuilt))
      const status = [...problems, ...changed]
      lines.push(
        `  ${file.web.padEnd(44)} ${status.length ? status.join('; ') : 'source unchanged'}`
      )
    }

    const newer = paper.watch
      .flatMap((dir) => walk(join(project, dir)))
      .filter((f) => !sourcePaths.has(f))
      .map((f) => ({ f, st: statSync(f) }))
      .filter(({ st }) => st.size >= MIN_BYTES && st.mtimeMs > builtUpTo + 60_000)
      .sort((a, b) => b.st.mtimeMs - a.st.mtimeMs)
    if (newer.length) {
      attention = true
      lines.push(`  newer PDFs in ${paper.watch.join(', ')}:`)
      for (const { f, st } of newer.slice(0, MAX_NEWER)) {
        const pages = pageCount(f)
        lines.push(
          `    ${stamp(st.mtimeMs)}  ${String(pages ?? '?').padStart(3)} pp  ${relative(project, f)}`
        )
      }
      if (newer.length > MAX_NEWER) lines.push(`    ... and ${newer.length - MAX_NEWER} more`)
    }

    const published = paper.files
      .map((f) => f.published)
      .sort()
      .at(-1)
    console.log(`\n${paper.id}${attention ? '  <- needs a look' : ''}`)
    console.log(`  live since ${published} | ${paper.project}`)
    for (const line of lines) console.log(line)
    if (attention) flagged.push(paper.id)
  }
  console.log(
    `\n${flagged.length} of ${ledger.papers.length} papers need a look${flagged.length ? ': ' + flagged.join(', ') : ''}`
  )
}

const args = process.argv.slice(2)
const at = args.indexOf('--record')
if (at >= 0) record(args[at + 1], args.slice(at + 2))
else check()
