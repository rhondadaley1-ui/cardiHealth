const labs = [
  {
    name: 'Lipid Panel',
    updated: 'Oct 21',
    trend: 'LDL down 11%',
    status: 'Within target',
  },
  {
    name: 'Inflammatory Markers',
    updated: 'Oct 12',
    trend: 'hs-CRP stable',
    status: 'Monitoring',
  },
  {
    name: 'Metabolic Panel',
    updated: 'Sep 29',
    trend: 'Glucose trending down',
    status: 'Improving',
  },
]

const biomarkers = [
  { label: 'LDL-C', value: '92 mg/dL', range: 'Goal < 100', status: 'green' },
  { label: 'HDL-C', value: '61 mg/dL', range: 'Goal > 50', status: 'green' },
  { label: 'Triglycerides', value: '132 mg/dL', range: 'Goal < 150', status: 'green' },
  { label: 'hs-CRP', value: '1.6 mg/L', range: 'Goal < 2.0', status: 'amber' },
  { label: 'A1c', value: '5.6%', range: 'Goal < 5.7', status: 'green' },
  { label: 'BNP', value: '78 pg/mL', range: 'Goal < 100', status: 'green' },
]

const statusStyles: Record<string, string> = {
  green: 'bg-emerald-100 text-emerald-700',
  amber: 'bg-amber-100 text-amber-700',
  red: 'bg-rose-100 text-rose-700',
}

export function LabResultsSection() {
  return (
    <section className="mt-12 rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-coral">Lab Results</p>
          <h2 className="mt-3 text-2xl font-semibold text-slate-900">Biomarkers &amp; longitudinal trends</h2>
          <p className="mt-2 text-sm text-slate-600">
            Track every lab draw with AI-generated interpretations and highlight what needs action.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button className="inline-flex items-center justify-center rounded-full bg-brand-teal px-5 py-2 text-sm font-semibold text-white shadow-brand-lg transition hover:-translate-y-0.5 hover:bg-brand-teal-dark">
            Upload Lab PDF
          </button>
          <button className="inline-flex items-center justify-center rounded-full border border-brand-coral-deep px-5 py-2 text-sm font-semibold text-brand-coral-deep transition-colors hover:bg-brand-blush">
            Share with Cardiologist
          </button>
        </div>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr,1fr]">
        <div className="space-y-4">
          {labs.map((lab) => (
            <div key={lab.name} className="flex flex-col gap-3 rounded-2xl border border-brand-seafoam/80 bg-brand-foam p-5 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-base font-semibold text-slate-900">{lab.name}</p>
                <p className="text-sm text-slate-600">Updated {lab.updated}</p>
              </div>
              <div className="flex flex-col gap-1 text-sm md:text-right">
                <span className="font-semibold text-brand-teal">{lab.trend}</span>
                <span className="text-slate-500">{lab.status}</span>
              </div>
            </div>
          ))}
        </div>
        <aside className="rounded-2xl border border-brand-seafoam/80 bg-brand-foam p-5">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-teal">Key biomarkers</h3>
          <ul className="mt-4 space-y-3">
            {biomarkers.map((marker) => (
              <li key={marker.label} className="flex items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 shadow-sm shadow-teal-900/5">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{marker.label}</p>
                  <p className="text-xs text-slate-500">{marker.range}</p>
                </div>
                <div className="flex flex-col items-end gap-1 text-right text-sm">
                  <span className="font-semibold text-slate-800">{marker.value}</span>
                  <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${statusStyles[marker.status]}`}>
                    {marker.status === 'green' && 'Optimal'}
                    {marker.status === 'amber' && 'Watch'}
                    {marker.status === 'red' && 'Critical'}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
