import { profile } from '../data/profile'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:px-8 lg:py-28">
        <div>
          <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-1 text-sm font-medium text-blue-700">
            Open to Research Administration, Frontend, QA, and Implementation Support roles
          </span>

          <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            {profile.name}
            <span className="mt-3 block text-slate-500">{profile.title}</span>
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">{profile.subtitle}</p>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">{profile.summary}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              View Projects
            </a>
            <a
              href="#research-admin"
              className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
            >
              Explore Research Work
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {profile.stats.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl border border-slate-200/80 bg-white/80 p-5 shadow-sm backdrop-blur"
              >
                <div className="text-2xl font-semibold text-slate-950">{item.value}</div>
                <div className="mt-1 text-sm text-slate-500">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] border border-slate-200/80 bg-white/85 p-6 shadow-sm backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
              Career Snapshot
            </p>
            <div className="mt-5 space-y-5">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">Research Operations</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Experienced in grant budgeting, compliance-ready documentation, reporting discipline,
                  and multi-stakeholder coordination.
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">Digital Delivery</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Built web and mobile case studies using React, Tailwind CSS, Firebase, Node.js,
                  Kotlin, and TensorFlow integration.
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">Leadership & Execution</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Demonstrated execution strength through event operations, documentation work, and
                  deadline-driven collaboration.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200/80 bg-slate-950 p-6 text-white shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
              Core Value
            </p>
            <p className="mt-4 text-xl font-semibold leading-8">
              I bring structure, communication, and implementation together in one workflow.
            </p>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-300">
              {profile.quickFacts.map((fact) => (
                <li key={fact} className="flex gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-blue-400" />
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
