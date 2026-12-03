import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { teaching, type TeachingListing } from '../content'

function CourseRow({ course }: { course: TeachingListing }) {
  const body = (
    <>
      <div className="min-w-0">
        {course.code && (
          <span className="text-xs font-bold uppercase tracking-widest text-green block mb-0.5">
            {course.code}
          </span>
        )}
        <span
          className={`font-semibold leading-snug ${course.to ? 'text-ink group-hover:text-green transition-colors' : 'text-ink'}`}
        >
          {course.title}
        </span>
        {course.level && <span className="text-muted-light text-sm"> · {course.level}</span>}
      </div>
      <div className="flex items-center gap-3 sm:shrink-0 sm:text-right">
        <span className="text-muted text-sm">{course.terms}</span>
        {course.to && (
          <ArrowRight
            size={16}
            className="text-green shrink-0 transition-transform group-hover:translate-x-0.5"
          />
        )}
      </div>
    </>
  )

  const layout = 'flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-6'

  if (course.to) {
    return (
      <Link
        to={course.to}
        className={`group ${layout} bg-panel border border-line rounded-lg px-5 py-4 hover:border-green/30 hover:shadow-card-hover transition-all`}
      >
        {body}
      </Link>
    )
  }
  return <div className={`${layout} px-5 py-3`}>{body}</div>
}

export default function Teaching() {
  return (
    <div className="reading-container py-12">
      <header className="mb-10">
        <span className="text-xs font-bold uppercase tracking-widest text-green mb-2 block">
          Courses taught as instructor of record
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-ink">{teaching.page.title}</h1>
      </header>

      <div className="space-y-10">
        {teaching.institutions.map((institution) => (
          <section key={institution.name}>
            <h3 className="text-lg font-bold text-ink mb-3">{institution.name}</h3>
            <div className="space-y-2">
              {institution.courses.map((course) => (
                <CourseRow key={course.title} course={course} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
