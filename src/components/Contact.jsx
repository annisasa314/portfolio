import { profile } from '../data/profile'

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="rounded-[36px] border border-slate-200/80 bg-slate-950 px-8 py-10 text-white shadow-sm sm:px-10 lg:px-12 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">Contact</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Let&apos;s build meaningful work together.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300">
              This section should stay simple and professional. Keep contact options clear, add your
              LinkedIn and GitHub later, and make it easy for recruiters to reach you.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5 transition hover:border-slate-700"
            >
              <p className="text-sm text-slate-400">Email</p>
              <p className="mt-2 text-sm font-semibold text-white sm:text-base">{profile.email}</p>
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s+/g, '')}`}
              className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5 transition hover:border-slate-700"
            >
              <p className="text-sm text-slate-400">Phone</p>
              <p className="mt-2 text-sm font-semibold text-white sm:text-base">{profile.phone}</p>
            </a>
            <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5 sm:col-span-2">
              <p className="text-sm text-slate-400">Location</p>
              <p className="mt-2 text-sm font-semibold text-white sm:text-base">{profile.location}</p>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                Recommended additions: LinkedIn URL, GitHub URL, portfolio demo links, and selected
                case-study repository links.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
