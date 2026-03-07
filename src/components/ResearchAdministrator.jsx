import { researchAdminData } from '../data/research'

export default function ResearchAdministrator() {
  return (
    <section id="research-admin" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-600">
          Research Administrator
        </p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          A dedicated section for grant administration and research support work.
        </h2>
        <p className="mt-4 text-base leading-7 text-slate-600">
          This section should feel distinct from general experience because it tells a stronger story
          about budget ownership, reporting discipline, and coordination with multiple stakeholders.
        </p>
      </div>

      <div className="mt-10 grid gap-6 xl:grid-cols-2">
        {researchAdminData.map((item) => (
          <article
            key={item.id}
            id={item.anchor}
            className="rounded-[32px] border border-slate-200/80 bg-white/85 p-8 shadow-sm backdrop-blur"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
                {item.sectionTitle}
              </span>
              <span className="text-sm font-medium text-slate-500">{item.period}</span>
            </div>

            <h3 className="mt-6 text-2xl font-semibold text-slate-950">{item.role}</h3>
            <p className="mt-2 text-base text-slate-600">{item.organization}</p>
            <p className="mt-5 text-base leading-8 text-slate-600">{item.shortDescription}</p>

            <div className="mt-6">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
                Tools / workflow
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                {item.technologies.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
                Impact
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-600">
                {item.impact.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-blue-500" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 rounded-2xl bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-900">Suggested visual layout</p>
              <p className="mt-2 text-sm leading-7 text-slate-600">{item.visualSuggestion}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
