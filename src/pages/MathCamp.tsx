import { Link } from 'react-router-dom'
import { ArrowRight, Download } from 'lucide-react'
import { getMathCampQuiz, mathcamp, type MathCampUnit } from '../content'

function UnitCard({ unit }: { unit: MathCampUnit }) {
  const count = unit.graphs.length
  const quiz = getMathCampQuiz(unit.id)

  // Units without interactive material get no page of their own; the slides
  // are offered straight from the card instead.
  if (count === 0 && !quiz) {
    return (
      <div className="bg-panel border border-line rounded-lg p-6 flex flex-col">
        <div className="opacity-60">
          <div className="flex items-baseline justify-between gap-3 mb-2">
            <span className="text-xs font-bold uppercase tracking-widest text-muted-light">
              Unit {unit.number}
            </span>
            <span className="text-xs text-muted-light shrink-0">Slides only</span>
          </div>
          <h2 className="text-ink font-bold text-lg mb-2">{unit.title}</h2>
          <p className="text-muted text-sm leading-relaxed mb-3">{unit.description}</p>
        </div>
        <a
          href={unit.slides.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-green hover:text-green-hover transition-colors mt-auto"
        >
          <Download size={14} />
          Slides (PDF, {unit.slides.pages} pp)
        </a>
      </div>
    )
  }

  return (
    <Link
      to={`/teaching/math-camp/${unit.id}`}
      className="group bg-panel border border-line rounded-lg p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover hover:border-green/30 flex flex-col"
    >
      <div className="flex items-baseline justify-between gap-3 mb-2">
        <span className="text-xs font-bold uppercase tracking-widest text-green">
          Unit {unit.number}
        </span>
        <span className="text-xs text-muted-light shrink-0">
          Slides
          {count > 0 && ` \u00b7 ${count} ${count === 1 ? 'graph' : 'graphs'}`}
          {quiz && ` \u00b7 ${quiz.questions.filter((q) => q.core).length} questions`}
        </span>
      </div>
      <h2 className="text-ink font-bold text-lg mb-2 group-hover:text-green transition-colors">
        {unit.title}
      </h2>
      <p className="text-muted text-sm leading-relaxed mb-3">{unit.description}</p>
      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-green mt-auto">
        Open unit
        <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  )
}

export default function MathCamp() {
  return (
    <div className="site-container py-12">
      <nav className="text-sm text-muted mb-6">
        <Link to="/teaching" className="hover:text-green transition-colors">
          Teaching
        </Link>
        <span className="mx-2 text-muted-light">/</span>
        <span>Math Camp</span>
      </nav>
      <header className="mb-12">
        <span className="text-xs font-bold uppercase tracking-widest text-green mb-2 block">
          Stony Brook University · Graduate · Fall 2026, 2025, 2024
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-ink mb-3">{mathcamp.page.title}</h1>
        <p className="text-lg text-muted max-w-2xl mb-4">{mathcamp.page.subtitle}</p>
        <p className="text-muted max-w-2xl leading-relaxed">{mathcamp.page.description}</p>
        <a
          href={mathcamp.page.syllabus.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-green text-white rounded-lg font-semibold text-sm hover:bg-green-hover transition-colors shadow-sm mt-6"
        >
          <Download size={16} />
          2026 syllabus (PDF, {mathcamp.page.syllabus.pages} pp)
        </a>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mathcamp.units.map((unit) => (
          <UnitCard key={unit.id} unit={unit} />
        ))}
      </div>

      <div className="bg-green-soft/50 border border-green/15 rounded-lg p-6 mt-16 mb-8">
        <h3 className="text-lg font-bold text-ink mb-2">{mathcamp.note.title}</h3>
        <p className="text-muted leading-relaxed">{mathcamp.note.body}</p>
      </div>
    </div>
  )
}
