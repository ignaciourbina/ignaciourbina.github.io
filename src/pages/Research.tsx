import SectionHeader from '../components/SectionHeader'
import { research } from '../content'
import { versionedPdf } from '../lib/pdfVersion'

function renderMarkdown(text: string) {
  return text
    .replace(
      /\[(.*?)\]\((.*?)\)/g,
      '<a href="$2" class="text-green hover:underline" target="_blank" rel="noreferrer">$1</a>'
    )
    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-ink">$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
}

export default function Research() {
  const photo = research.page.photo

  return (
    <>
      {/* Full-width header over the APSA 2026 poster-session photo */}
      <header className="relative h-[30rem] md:h-[28rem] overflow-hidden bg-ink">
        <img
          src={photo.src}
          alt={photo.alt}
          width={1600}
          height={1200}
          className="absolute inset-0 w-full h-full max-w-none object-cover rounded-none object-[35%_30%] md:object-[50%_32%]"
        />
        {/* Phones: fade up from the bottom. Wider: fade in from the right, over the screen */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/0 md:bg-gradient-to-l md:from-ink/95 md:from-25% md:via-ink/70 md:via-45% md:to-ink/0 md:to-65%" />
        <div className="relative reading-container h-full flex flex-col justify-end md:justify-center pb-20 md:pb-0">
          <div className="md:ml-auto md:w-[44%]">
            <span className="text-xs font-bold uppercase tracking-widest text-green-soft mb-2 block">
              Projects & papers
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3">
              {research.page.title}
            </h1>
            <p className="text-lg text-white/85 max-w-md">{research.page.subtitle}</p>
          </div>
        </div>
        <a
          href={photo.posterUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-4 right-4 md:right-6 text-xs font-medium text-white/90 bg-ink/60 backdrop-blur px-3 py-1.5 rounded-full hover:bg-green transition-colors"
        >
          {photo.linkLabel}
        </a>
      </header>

      <div className="reading-container py-12">
        {/* Dissertation */}
        <SectionHeader kicker="Dissertation">{research.dissertation.title}</SectionHeader>
        <p className="text-muted text-sm mb-8">{research.dissertation.committee}</p>

        <div className="space-y-6 mb-16">
          {research.dissertation.papers.map((paper, index) => (
            <div
              key={index}
              className="bg-panel border border-line rounded-lg p-6 hover:border-green/30 transition-colors"
            >
              <div className="flex items-start justify-between gap-4 mb-2">
                <h3 className="text-ink font-semibold leading-snug">
                  <span
                    className="text-muted font-normal"
                    dangerouslySetInnerHTML={{ __html: renderMarkdown(paper.authors) + '. ' }}
                  />
                  <em>{paper.title}</em>
                </h3>
                {paper.note && (
                  <span className="text-xs font-bold text-green bg-green-soft px-2.5 py-1 rounded-full shrink-0">
                    {paper.note}
                  </span>
                )}
              </div>
              <p className="text-muted text-sm leading-relaxed">{paper.description}</p>
              <div className="flex flex-wrap gap-x-4 mt-3">
                {'pdfUrl' in paper && paper.pdfUrl && (
                  <a
                    href={versionedPdf(paper.pdfUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-green hover:text-green-hover transition-colors"
                  >
                    Download Paper (PDF)
                  </a>
                )}
                {'appendixUrl' in paper && paper.appendixUrl && (
                  <a
                    href={versionedPdf(paper.appendixUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-green hover:text-green-hover transition-colors"
                  >
                    Download Supplemental Information (PDF)
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Published */}
        <SectionHeader kicker="Peer-reviewed">{research.published.title}</SectionHeader>

        <ul className="space-y-4 mb-16">
          {research.published.papers.map((paper, index) => (
            <li key={index} className="py-3">
              <p
                className="text-muted leading-relaxed"
                dangerouslySetInnerHTML={{ __html: renderMarkdown(paper.citation) }}
              />
            </li>
          ))}
        </ul>

        {/* Working Papers */}
        <SectionHeader kicker="In preparation">{research.working.title}</SectionHeader>

        <div className="space-y-6 mb-16">
          {research.working.papers.map((paper, index) => (
            <div
              key={index}
              className="border-l-[3px] border-line pl-5 hover:border-green transition-colors"
            >
              <div className="flex items-start justify-between gap-4 mb-1">
                <h3 className="text-ink font-semibold leading-snug">
                  <span
                    className="text-muted font-normal"
                    dangerouslySetInnerHTML={{ __html: renderMarkdown(paper.authors) + '. ' }}
                  />
                  <em>{paper.title}</em>
                </h3>
                {'note' in paper && paper.note && (
                  <span className="text-xs font-bold text-green bg-green-soft px-2.5 py-1 rounded-full shrink-0">
                    {paper.note}
                  </span>
                )}
              </div>
              <p className="text-muted text-sm leading-relaxed mb-1">{paper.description}</p>
              {paper.presentations && (
                <p className="text-muted-light text-xs">{paper.presentations}</p>
              )}
              <div className="flex flex-wrap gap-x-4 mt-2">
                {'pdfUrl' in paper && paper.pdfUrl && (
                  <a
                    href={versionedPdf(paper.pdfUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-green hover:text-green-hover transition-colors"
                  >
                    Download Paper (PDF)
                  </a>
                )}
                {'appendixUrl' in paper && paper.appendixUrl && (
                  <a
                    href={versionedPdf(paper.appendixUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-green hover:text-green-hover transition-colors"
                  >
                    Download Appendix (PDF)
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Work in Progress */}
        <SectionHeader kicker="Ongoing">{research.inProgress.title}</SectionHeader>

        <div className="space-y-5">
          {research.inProgress.papers.map((paper, index) => (
            <div
              key={index}
              className="border-l-[3px] border-line pl-5 hover:border-green transition-colors"
            >
              <h3 className="text-ink font-semibold leading-snug mb-1">
                <span
                  className="text-muted font-normal"
                  dangerouslySetInnerHTML={{ __html: renderMarkdown(paper.authors) + '. ' }}
                />
                <em>{paper.title}</em>
              </h3>
              <p className="text-muted text-sm leading-relaxed">{paper.description}</p>
            </div>
          ))}
        </div>

        {/* Useful Links */}
        <SectionHeader kicker="Links">{research.usefulLinks.title}</SectionHeader>
        <ul className="space-y-0 mb-10">
          {research.usefulLinks.items.map((link, index) => (
            <li
              key={index}
              className={`py-3 ${index < research.usefulLinks.items.length - 1 ? 'border-b border-line' : ''}`}
            >
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green font-medium hover:text-green-hover transition-colors"
              >
                {link.title}
              </a>
              <span className="text-muted"> — {link.description}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
