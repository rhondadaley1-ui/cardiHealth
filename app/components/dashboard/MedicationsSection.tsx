const medications = [
  {
    name: 'Rosuvastatin',
    dosage: '10 mg • Evening',
    status: 'On Track',
    refill: 'Refill in 12 days',
  },
  {
    name: 'Metoprolol Succinate',
    dosage: '50 mg • Morning',
    status: 'Taken 07:30',
    refill: 'Refill in 28 days',
  },
  {
    name: 'Aspirin',
    dosage: '81 mg • Daily',
    status: 'Missed yesterday',
    refill: 'Over-the-counter',
  },
]

const adherence = [
  { label: '7-day adherence', value: '93%' },
  { label: 'Upcoming refills', value: '2' },
  { label: 'Side effect flags', value: '0' },
]

export function MedicationsSection() {
  return (
    <section className="mt-12 grid gap-6 lg:grid-cols-[2fr,1fr]">
      <div className="rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-coral">Medications</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900">Today’s medication plan</h2>
            <p className="mt-2 text-sm text-slate-600">
              Review scheduled doses, confirm adherence, and request a refill in one place.
            </p>
          </div>
          <button className="inline-flex items-center justify-center rounded-full bg-brand-teal px-5 py-2 text-sm font-semibold text-white shadow-brand-lg transition hover:-translate-y-0.5 hover:bg-brand-teal-dark">
            Log Dose
          </button>
        </div>
        <div className="mt-6 space-y-4">
          {medications.map((medication) => (
            <div key={medication.name} className="flex flex-col gap-3 rounded-2xl border border-brand-seafoam/80 bg-brand-foam p-5 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-base font-semibold text-slate-900">{medication.name}</p>
                <p className="text-sm text-slate-600">{medication.dosage}</p>
              </div>
              <div className="flex flex-col gap-1 text-sm md:text-right">
                <span className="font-semibold text-brand-teal">{medication.status}</span>
                <span className="text-slate-500">{medication.refill}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <aside className="space-y-4 rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
        <h3 className="text-lg font-semibold text-slate-900">Adherence Overview</h3>
        <ul className="space-y-3">
          {adherence.map((item) => (
            <li key={item.label} className="flex items-center justify-between rounded-2xl border border-brand-seafoam/80 bg-brand-foam px-4 py-3">
              <span className="text-sm font-medium text-slate-600">{item.label}</span>
              <span className="text-sm font-semibold text-brand-teal">{item.value}</span>
            </li>
          ))}
        </ul>
        <button className="w-full rounded-full border border-brand-coral-deep px-5 py-2 text-sm font-semibold text-brand-coral-deep transition-colors hover:bg-brand-blush">
          Request Refill
        </button>
        <button className="w-full rounded-full border border-slate-200 px-5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-brand-teal hover:text-brand-teal">
          Review Side Effects
        </button>
      </aside>
    </section>
  )
}
