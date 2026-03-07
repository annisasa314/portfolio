import { profile } from '../data/profile'

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-[32px] border border-slate-200/80 bg-white/85 p-8 shadow-sm backdrop-blur sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-600">About Me</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            A hybrid profile for structured operations and digital execution.
          </h2>
          <p className="mt-6 text-base leading-8 text-slate-600">{profile.about}</p>
          <p className="mt-4 text-base leading-8 text-slate-600">
            My portfolio is intentionally positioned to show both sides of my strength: operational
            reliability in research and project administration, and hands-on capability in product,
            UI, documentation, and testing work.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {profile.focusAreas.map((item) => (
              <span
                key={item}
                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[32px] border border-slate-200/80 bg-white/85 p-8 shadow-sm backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
              Quick Profile
            </p>
            <div className="mt-6 space-y-5">
              <div>
                <p className="text-sm text-slate-500">Education</p>
                <p className="mt-1 text-lg font-semibold text-slate-950">{profile.education.school}</p>
                <p className="text-sm text-slate-600">
                  {profile.education.degree} - {profile.education.concentration}
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">Study Period</p>
                  <p className="mt-1 font-semibold text-slate-900">{profile.education.period}</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">GPA</p>
                  <p className="mt-1 font-semibold text-slate-900">{profile.education.gpa}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[32px] border border-slate-200/80 bg-white/85 p-8 shadow-sm backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
              Professional Direction
            </p>
            <ul className="mt-5 space-y-4 text-sm leading-7 text-slate-600">
              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-blue-500" />
                <span>Best fit for roles that require both documentation rigor and practical execution.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-blue-500" />
                <span>Strong positioning for research admin, project support, PMO, QA, or junior frontend roles.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-blue-500" />
                <span>Portfolio should emphasize measurable responsibility, clarity, and delivery readiness.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
