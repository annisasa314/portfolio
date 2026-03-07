import { projects } from '../data/projects'

const featuredProjects = projects.filter((project) => project.featured)

export default function ProjectHighlights() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-600">
            Project Highlights
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Three portfolio pieces that best represent your current strengths.
          </h2>
        </div>
        <a
          href="#projects"
          className="text-sm font-semibold text-slate-700 underline decoration-slate-300 underline-offset-4 transition hover:text-slate-950"
        >
          See full project list
        </a>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {featuredProjects.map((project) => (
          <article
            key={project.id}
            className="rounded-[28px] border border-slate-200/80 bg-white/85 p-6 shadow-sm backdrop-blur"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
                {project.menuLabel}
              </span>
              <span className="text-xs font-medium text-slate-500">{project.period}</span>
            </div>
            <h3 className="mt-5 text-xl font-semibold text-slate-950">{project.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{project.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-700"
                >
                  {tool}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
