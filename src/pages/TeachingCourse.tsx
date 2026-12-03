import { Link, useParams } from 'react-router-dom'
import { Download } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import Button from '../components/Button'
import { getTeachingCourse } from '../content'
import { versionedPdf } from '../lib/pdfVersion'

export default function TeachingCourse() {
  const { slug = '' } = useParams()
  const course = getTeachingCourse(slug)

  if (!course) {
    return (
      <div className="reading-container py-12">
        <p className="text-muted">
          Course not found.{' '}
          <Link to="/teaching" className="text-green hover:text-green-hover transition-colors">
            Back to Teaching
          </Link>
        </p>
      </div>
    )
  }

  const { materials, readings } = course

  return (
    <div className="reading-container py-12">
      <nav className="text-sm text-muted mb-6">
        <Link to="/teaching" className="hover:text-green transition-colors">
          Teaching
        </Link>
        <span className="mx-2 text-muted-light">/</span>
        <span>{course.code ?? course.title}</span>
      </nav>

      <header className="mb-4">
        <span className="text-xs font-bold uppercase tracking-widest text-green mb-2 block">
          {course.code ? `${course.code} · ${course.institution}` : course.institution}
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-ink mb-3">{course.title}</h1>
        <p className="text-muted text-sm mb-6">
          {course.level} · Instructor of record · {course.terms}
        </p>
        {course.description && <p className="text-muted leading-relaxed">{course.description}</p>}
      </header>

      <SectionHeader kicker="Course outline">
        {course.syllabi.length > 1 ? 'Syllabi' : 'Syllabus'}
      </SectionHeader>
      <ul className="space-y-0">
        {course.syllabi.map((syllabus, index) => (
          <li
            key={syllabus.url}
            className={`py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 ${index < course.syllabi.length - 1 ? 'border-b border-line' : ''}`}
          >
            <span>
              <span className="text-ink font-semibold">{syllabus.term}</span>
              <span className="text-muted-light text-sm"> · {syllabus.section}</span>
            </span>
            <a
              href={versionedPdf(syllabus.url)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-green hover:text-green-hover transition-colors"
            >
              <Download size={14} />
              Syllabus (PDF, {syllabus.pages} pp)
            </a>
          </li>
        ))}
      </ul>

      {materials && (
        <>
          <SectionHeader kicker="Materials">{materials.title}</SectionHeader>
          <p className="text-muted mb-6 leading-relaxed">{materials.description}</p>
          <dl className="mb-8">
            {materials.contents.map((item, index) => (
              <div
                key={item.label}
                className={`py-3 ${index < materials.contents.length - 1 ? 'border-b border-line' : ''}`}
              >
                <dt className="text-ink font-semibold inline">{item.label}</dt>
                <dd className="text-muted inline"> — {item.description}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-3">
            <Button href={materials.liveDemoUrl}>{materials.liveDemoLabel}</Button>
            <Button href={materials.repositoryUrl} variant="outline">
              {materials.repositoryLabel}
            </Button>
          </div>
        </>
      )}

      {readings && (
        <>
          <SectionHeader kicker="Readings">Recommended Books</SectionHeader>
          <ul className="mb-10">
            {readings.books.map((book, index) => (
              <li
                key={book.title}
                className={`py-3 text-muted ${index < readings.books.length - 1 ? 'border-b border-line' : ''}`}
              >
                <strong className="text-ink font-semibold">{book.topic}</strong> —{' '}
                <em>{book.title}</em>
                {book.author && ` by ${book.author}`}
                {book.note && <span className="text-green text-sm ml-1">({book.note})</span>}
              </li>
            ))}
          </ul>
          <h3 className="text-lg font-bold text-ink mb-4">Online Resources</h3>
          <ul className="mb-10">
            {readings.online.map((resource, index) => (
              <li
                key={resource.url}
                className={`py-3 ${index < readings.online.length - 1 ? 'border-b border-line' : ''}`}
              >
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green font-medium hover:text-green-hover transition-colors"
                >
                  {resource.title}
                </a>
                <span className="text-muted"> — {resource.description}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
