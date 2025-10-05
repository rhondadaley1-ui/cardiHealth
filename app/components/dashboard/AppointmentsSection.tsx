const upcoming = [
  {
    title: 'Preventive cardiology consult',
    date: 'Oct 28 • 2:00 PM',
    type: 'Video visit',
    provider: 'Dr. Maya Srinivasan',
  },
  {
    title: 'Behavioral coaching session',
    date: 'Nov 1 • 11:30 AM',
    type: 'Virtual',
    provider: 'Elena Duarte',
  },
]

const past = [
  {
    title: 'Cardiac rehab review',
    date: 'Oct 15 • Completed',
    summary: 'Updated exercise protocol and HR zones.',
  },
  {
    title: 'Primary care follow-up',
    date: 'Oct 3 • Completed',
    summary: 'Blood work ordered and medication review.',
  },
]

export function AppointmentsSection() {
  return (
    <section className="mt-12 grid gap-6 lg:grid-cols-[1.6fr,1fr]">
      <div className="rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-coral">Appointments</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900">Manage your upcoming visits</h2>
            <p className="mt-2 text-sm text-slate-600">Join virtual visits, reschedule, or review preparation checklists.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="inline-flex items-center justify-center rounded-full bg-brand-teal px-5 py-2 text-sm font-semibold text-white shadow-brand-lg transition hover:-translate-y-0.5 hover:bg-brand-teal-dark">
              Schedule Visit
            </button>
            <button className="inline-flex items-center justify-center rounded-full border border-brand-coral-deep px-5 py-2 text-sm font-semibold text-brand-coral-deep transition-colors hover:bg-brand-blush">
              Share Calendar
            </button>
          </div>
        </div>
        <div className="mt-6 space-y-4">
          {upcoming.map((appointment) => (
            <article key={appointment.title} className="flex flex-col gap-3 rounded-2xl border border-brand-seafoam/80 bg-brand-foam p-5 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-base font-semibold text-slate-900">{appointment.title}</h3>
                <p className="text-sm text-slate-600">{appointment.provider}</p>
              </div>
              <div className="flex flex-col gap-1 text-sm md:text-right">
                <span className="font-semibold text-brand-teal">{appointment.date}</span>
                <span className="text-slate-500">{appointment.type}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
      <aside className="rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
        <h3 className="text-lg font-semibold text-slate-900">Recent visits</h3>
        <div className="mt-5 space-y-4">
          {past.map((visit) => (
            <div key={visit.title} className="rounded-2xl border border-brand-seafoam/80 bg-brand-foam p-4">
              <p className="text-sm font-semibold text-slate-900">{visit.title}</p>
              <p className="text-xs font-medium uppercase tracking-wide text-brand-teal">{visit.date}</p>
              <p className="mt-2 text-sm text-slate-600">{visit.summary}</p>
            </div>
          ))}
        </div>
      </aside>
    </section>
  )
}
