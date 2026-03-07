import { profile } from '../data/profile'

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-600">Skills</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          Professional strengths, technical capabilities, and tools I work with.
        </h2>
        <p className="mt-4 text-base leading-7 text-slate-600">
          This section is arranged to help recruiters quickly understand both your operational and
          technical value. Keep it easy to scan, grouped by capability, and supported by real work.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {profile.skillGroups.map((group) => (
          <div
            key={group.title}
            className="rounded-[28px] border border-slate-200/80 bg-white/85 p-6 shadow-sm backdrop-blur"
          >
            <h3 className="text-lg font-semibold text-slate-950">{group.title}</h3>
            <div className="mt-5 flex flex-wrap gap-3">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-[28px] border border-slate-200/80 bg-white/85 p-6 shadow-sm backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
            Tools & Technology
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {profile.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] border border-slate-200/80 bg-white/85 p-6 shadow-sm backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
              Certifications
            </p>
            <div className="mt-5 space-y-3 text-sm leading-6 text-slate-600">
              {profile.certifications.map((item) => (
                <div key={item} className="rounded-2xl bg-slate-50 p-3">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200/80 bg-white/85 p-6 shadow-sm backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
              Languages
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {profile.languages.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
