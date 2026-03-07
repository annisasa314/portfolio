import { experienceData } from '../data/experience'

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-600">Experience</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          A career path shaped by administration, implementation support, and leadership.
        </h2>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Recruiters should be able to scan your timeline quickly, see role progression, and connect
          each experience to real operational or technical value.
        </p>
      </div>

      <div className="mt-12 space-y-6">
        {experienceData.map((item, index) => (
          <article
            key={item.id}
            className="grid gap-5 rounded-[28px] border border-slate-200/80 bg-white/85 p-6 shadow-sm backdrop-blur lg:grid-cols-[180px_1fr]"
          >
            <div>
              <div className="inline-flex rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                {item.type}
              </div>
              <p className="mt-4 text-sm font-medium text-slate-500">#{String(index + 1).padStart(2, '0')}</p>
              <p className="mt-2 text-sm text-slate-500">{item.period}</p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-950">{item.title}</h3>
              <p className="mt-2 text-base text-slate-600">{item.company}</p>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-600">
                {item.highlights.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-blue-500" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
