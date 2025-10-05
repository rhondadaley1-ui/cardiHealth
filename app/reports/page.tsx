import MainNav from '../components/MainNav'

const availableReports = [
  {
    title: 'Monthly Health Summary',
    description: 'Comprehensive overview of vitals, medications, and lifestyle metrics',
    icon: '📊',
    lastGenerated: 'Oct 1, 2025',
    format: 'PDF',
  },
  {
    title: 'Provider Visit Report',
    description: 'Formatted summary for your next cardiology appointment',
    icon: '🩺',
    lastGenerated: 'Sep 25, 2025',
    format: 'PDF',
  },
  {
    title: 'Lab Results Trend Analysis',
    description: 'Biomarker changes over time with AI interpretation',
    icon: '🧪',
    lastGenerated: 'Oct 3, 2025',
    format: 'PDF',
  },
  {
    title: 'Medication Adherence Report',
    description: 'Track compliance and identify patterns',
    icon: '💊',
    lastGenerated: 'Oct 4, 2025',
    format: 'PDF',
  },
  {
    title: 'Exercise Progress Report',
    description: 'Activity trends, heart rate zones, and fitness improvements',
    icon: '🏃',
    lastGenerated: 'Oct 4, 2025',
    format: 'PDF',
  },
  {
    title: 'Nutrition Analysis',
    description: 'Macro breakdown, sodium intake, and dietary patterns',
    icon: '🥗',
    lastGenerated: 'Oct 4, 2025',
    format: 'PDF',
  },
]

const keyMetrics = [
  {
    label: 'Average Blood Pressure',
    value: '118/74',
    change: '-6/-4',
    trend: 'down',
    period: 'Last 30 days',
  },
  {
    label: 'Resting Heart Rate',
    value: '62 bpm',
    change: '-3 bpm',
    trend: 'down',
    period: 'Last 30 days',
  },
  {
    label: 'HRV (7-day avg)',
    value: '68 ms',
    change: '+5 ms',
    trend: 'up',
    period: 'Last 7 days',
  },
  {
    label: 'LDL Cholesterol',
    value: '92 mg/dL',
    change: '-12 mg/dL',
    trend: 'down',
    period: 'Last 90 days',
  },
  {
    label: 'Medication Adherence',
    value: '93%',
    change: '+5%',
    trend: 'up',
    period: 'Last 30 days',
  },
  {
    label: 'Active Minutes/Week',
    value: '165 min',
    change: '+25 min',
    trend: 'up',
    period: 'Last 4 weeks',
  },
]

export default function ReportsPage() {
  return (
    <main id="main-content" className="min-h-screen bg-brand-cream text-slate-800">
      <MainNav />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <header className="flex flex-col gap-6 rounded-3xl bg-white/80 p-8 shadow-sm shadow-teal-900/5 backdrop-blur md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-coral">Reports & Analytics</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900 md:text-4xl">Your Health Insights</h1>
            <p className="mt-4 max-w-2xl text-base text-slate-600">
              Generate comprehensive reports, track trends, and share summaries with your care team.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button className="inline-flex items-center justify-center rounded-full bg-brand-teal px-6 py-3 text-sm font-semibold text-white shadow-brand-lg transition-transform hover:-translate-y-0.5 hover:bg-brand-teal-dark">
              Generate Report
            </button>
            <button className="inline-flex items-center justify-center rounded-full border border-brand-coral-deep px-6 py-3 text-sm font-semibold text-brand-coral-deep transition-colors hover:bg-brand-blush">
              Export Data
            </button>
          </div>
        </header>

        <section className="mt-10 rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
          <h2 className="text-xl font-semibold text-slate-900">Key Metrics Overview</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {keyMetrics.map((metric) => (
              <div key={metric.label} className="rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-5">
                <p className="text-sm font-medium text-slate-500">{metric.label}</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900">{metric.value}</p>
                <div className="mt-2 flex items-center gap-2">
                  <span className={`text-sm font-semibold ${metric.trend === 'up' ? 'text-brand-teal' : 'text-brand-teal'}`}>
                    {metric.trend === 'up' ? '↑' : '↓'} {metric.change}
                  </span>
                  <span className="text-xs text-slate-500">{metric.period}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold text-slate-900">Available Reports</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {availableReports.map((report) => (
              <div
                key={report.title}
                className="rounded-2xl border border-brand-seafoam/70 bg-white p-6 shadow-sm shadow-teal-900/5 transition hover:-translate-y-1 hover:border-brand-teal hover:shadow-brand-lg"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-foam text-2xl" aria-hidden>
                  {report.icon}
                </span>
                <h3 className="mt-4 text-base font-semibold text-slate-900">{report.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{report.description}</p>
                <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
                  <span>Last: {report.lastGenerated}</span>
                  <span>•</span>
                  <span>{report.format}</span>
                </div>
                <div className="mt-4 flex gap-2">
                  <button className="inline-flex flex-1 items-center justify-center rounded-full border border-brand-teal px-4 py-2 text-sm font-semibold text-brand-teal transition hover:bg-brand-seafoam">
                    View
                  </button>
                  <button className="inline-flex flex-1 items-center justify-center rounded-full bg-brand-teal px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-teal-dark">
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-[2fr,1fr]">
          <div className="rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
            <h2 className="text-xl font-semibold text-slate-900">Custom Report Builder</h2>
            <p className="mt-2 text-sm text-slate-600">
              Create a personalized report with specific metrics and date ranges.
            </p>
            <div className="mt-6 space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700">Report Type</label>
                <select className="mt-2 w-full rounded-xl border border-brand-seafoam/70 bg-brand-foam px-4 py-3 text-sm text-slate-900 transition focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/20">
                  <option>Health Summary</option>
                  <option>Provider Visit</option>
                  <option>Lab Trends</option>
                  <option>Medication Adherence</option>
                  <option>Exercise Progress</option>
                  <option>Nutrition Analysis</option>
                </select>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-slate-700">Start Date</label>
                  <input
                    type="date"
                    className="mt-2 w-full rounded-xl border border-brand-seafoam/70 bg-brand-foam px-4 py-3 text-sm text-slate-900 transition focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700">End Date</label>
                  <input
                    type="date"
                    className="mt-2 w-full rounded-xl border border-brand-seafoam/70 bg-brand-foam px-4 py-3 text-sm text-slate-900 transition focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Include Sections</label>
                <div className="mt-2 space-y-2">
                  {['Vitals', 'Medications', 'Lab Results', 'Exercise', 'Nutrition', 'Symptoms'].map((section) => (
                    <label key={section} className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="h-4 w-4 rounded border-brand-seafoam text-brand-teal focus:ring-brand-teal"
                      />
                      <span className="text-sm text-slate-700">{section}</span>
                    </label>
                  ))}
                </div>
              </div>
              <button className="inline-flex w-full items-center justify-center rounded-full bg-brand-teal px-6 py-3 text-sm font-semibold text-white shadow-brand-lg transition hover:-translate-y-0.5 hover:bg-brand-teal-dark">
                Generate Custom Report
              </button>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-3xl bg-brand-teal p-6 text-white shadow-brand-lg">
              <h3 className="text-lg font-semibold">Share with Provider</h3>
              <p className="mt-2 text-sm text-teal-50">
                Send reports directly to your care team via secure messaging or email.
              </p>
              <button className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-white px-5 py-2 text-sm font-semibold text-brand-teal shadow-sm transition hover:bg-brand-seafoam">
                Share Report
              </button>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-sm shadow-teal-900/5">
              <h3 className="text-lg font-semibold text-slate-900">Scheduled Reports</h3>
              <p className="mt-2 text-sm text-slate-600">
                Automatically generate and email reports on a schedule.
              </p>
              <div className="mt-4 space-y-3">
                <div className="rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-4">
                  <p className="text-sm font-semibold text-slate-900">Monthly Summary</p>
                  <p className="mt-1 text-xs text-slate-500">Every 1st of the month</p>
                  <p className="mt-2 text-xs text-brand-teal">Active</p>
                </div>
                <div className="rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-4">
                  <p className="text-sm font-semibold text-slate-900">Weekly Progress</p>
                  <p className="mt-1 text-xs text-slate-500">Every Monday</p>
                  <p className="mt-2 text-xs text-brand-teal">Active</p>
                </div>
              </div>
              <button className="mt-4 inline-flex w-full items-center justify-center rounded-full border border-brand-teal px-4 py-2 text-sm font-semibold text-brand-teal transition hover:bg-brand-seafoam">
                Manage Schedules
              </button>
            </div>
          </aside>
        </section>
      </div>
    </main>
  )
}
