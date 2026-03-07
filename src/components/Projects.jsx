import { useMemo, useState } from 'react'
import { projects } from '../data/projects'

const filters = ['All', 'Web Development', 'Software Engineering', 'Mobile Development', 'Implementation Support', 'Requirements Documentation', 'Community Engagement', 'Thesis', 'Data']

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') {
      return projects
    }

    return projects.filter((project) => project.category === activeFilter)
  }, [activeFilter])

  return (
    <section id="projects" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-600">Projects</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          Portfolio menu translated into recruiter-friendly project cards.
        </h2>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Each card includes a clear title, concise description, role, tools, impact, and suggested
          visual treatment so the portfolio can stay both informative and easy to scan.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              activeFilter === filter
                ? 'bg-slate-950 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-950'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 xl:grid-cols-2">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="rounded-[32px] border border-slate-200/80 bg-white/85 p-8 shadow-sm backdrop-blur"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
                  {project.menuLabel}
                </span>
                <h3 className="mt-5 text-2xl font-semibold text-slate-950">{project.title}</h3>
                <p className="mt-2 text-sm text-slate-500">
                  {project.organization} - {project.period}
                </p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] ${
                  project.placeholder
                    ? 'bg-amber-50 text-amber-700'
                    : 'bg-emerald-50 text-emerald-700'
                }`}
              >
                {project.status}
              </span>
            </div>

            <p className="mt-5 text-base leading-8 text-slate-600">{project.description}</p>

            <div className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
                  My role
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-700">{project.role}</p>

                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Technologies / tools
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-700"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Result / impact
                </p>
                <ul className="mt-3 space-y-3 text-sm leading-7 text-slate-600">
                  {project.impact.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 rounded-full bg-blue-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 rounded-2xl bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-900">Suggested card layout</p>
              <p className="mt-2 text-sm leading-7 text-slate-600">{project.visualSuggestion}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
