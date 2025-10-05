import MainNav from '../components/MainNav'

const documentCategories = [
  {
    category: 'Lab Results',
    icon: '🧪',
    count: 24,
    documents: [
      { name: 'Lipid Panel - Quest Diagnostics', date: 'Oct 3, 2025', size: '156 KB' },
      { name: 'Complete Blood Count', date: 'Sep 15, 2025', size: '142 KB' },
      { name: 'HbA1c Test Results', date: 'Aug 20, 2025', size: '128 KB' },
    ],
  },
  {
    category: 'Imaging',
    icon: '📷',
    count: 8,
    documents: [
      { name: 'Echocardiogram Report', date: 'Sep 28, 2025', size: '2.4 MB' },
      { name: 'Chest X-Ray', date: 'Jul 10, 2025', size: '1.8 MB' },
      { name: 'Cardiac CT Scan', date: 'May 5, 2025', size: '4.2 MB' },
    ],
  },
  {
    category: 'Prescriptions',
    icon: '💊',
    count: 12,
    documents: [
      { name: 'Rosuvastatin 10mg', date: 'Oct 1, 2025', size: '98 KB' },
      { name: 'Metoprolol Succinate 50mg', date: 'Sep 1, 2025', size: '95 KB' },
      { name: 'Aspirin 81mg', date: 'Aug 1, 2025', size: '92 KB' },
    ],
  },
  {
    category: 'Visit Notes',
    icon: '📝',
    count: 16,
    documents: [
      { name: 'Cardiology Follow-up - Dr. Srinivasan', date: 'Sep 25, 2025', size: '215 KB' },
      { name: 'Annual Physical Exam', date: 'Aug 10, 2025', size: '342 KB' },
      { name: 'Behavioral Health Consultation', date: 'Jul 18, 2025', size: '198 KB' },
    ],
  },
  {
    category: 'Insurance',
    icon: '📄',
    count: 6,
    documents: [
      { name: 'Insurance Card - Front & Back', date: 'Jan 1, 2025', size: '456 KB' },
      { name: 'Explanation of Benefits - Q3 2025', date: 'Sep 30, 2025', size: '234 KB' },
      { name: 'Prior Authorization - Cardiac CT', date: 'Apr 28, 2025', size: '178 KB' },
    ],
  },
  {
    category: 'Other',
    icon: '📁',
    count: 9,
    documents: [
      { name: 'Advance Directive', date: 'Mar 15, 2025', size: '312 KB' },
      { name: 'Medical Power of Attorney', date: 'Mar 15, 2025', size: '298 KB' },
      { name: 'Vaccination Records', date: 'Feb 10, 2025', size: '145 KB' },
    ],
  },
]

export default function DocumentsPage() {
  return (
    <main id="main-content" className="min-h-screen bg-brand-cream text-slate-800">
      <MainNav />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <header className="flex flex-col gap-6 rounded-3xl bg-white/80 p-8 shadow-sm shadow-teal-900/5 backdrop-blur md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-coral">Documents</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900 md:text-4xl">Your Medical Records</h1>
            <p className="mt-4 max-w-2xl text-base text-slate-600">
              Securely store, organize, and share your health documents with your care team.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button className="inline-flex items-center justify-center rounded-full bg-brand-teal px-6 py-3 text-sm font-semibold text-white shadow-brand-lg transition-transform hover:-translate-y-0.5 hover:bg-brand-teal-dark">
              Upload Document
            </button>
            <button className="inline-flex items-center justify-center rounded-full border border-brand-coral-deep px-6 py-3 text-sm font-semibold text-brand-coral-deep transition-colors hover:bg-brand-blush">
              Search
            </button>
          </div>
        </header>

        <section className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {documentCategories.map((cat) => (
            <div
              key={cat.category}
              className="rounded-2xl border border-brand-seafoam/70 bg-white p-6 shadow-sm shadow-teal-900/5 transition hover:-translate-y-1 hover:border-brand-teal hover:shadow-brand-lg"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-foam text-2xl" aria-hidden>
                  {cat.icon}
                </span>
                <span className="rounded-full bg-brand-seafoam px-3 py-1 text-xs font-semibold text-brand-teal-dark">
                  {cat.count} files
                </span>
              </div>
              <h2 className="mt-4 text-lg font-semibold text-slate-900">{cat.category}</h2>
              <div className="mt-4 space-y-2">
                {cat.documents.slice(0, 2).map((doc) => (
                  <div key={doc.name} className="rounded-xl border border-brand-seafoam/50 bg-brand-foam p-3">
                    <p className="text-sm font-medium text-slate-900">{doc.name}</p>
                    <div className="mt-1 flex items-center justify-between text-xs text-slate-500">
                      <span>{doc.date}</span>
                      <span>{doc.size}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-4 inline-flex w-full items-center justify-center rounded-full border border-brand-teal px-4 py-2 text-sm font-semibold text-brand-teal transition hover:bg-brand-seafoam">
                View All {cat.count}
              </button>
            </div>
          ))}
        </section>

        <section className="mt-10 rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
          <h2 className="text-xl font-semibold text-slate-900">Recent Activity</h2>
          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-4">
              <div className="flex items-center gap-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-teal text-white text-sm font-semibold">
                  QD
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Quest Diagnostics uploaded Lipid Panel</p>
                  <p className="text-xs text-slate-500">Oct 3, 2025 at 2:15 PM</p>
                </div>
              </div>
              <button className="inline-flex items-center gap-2 text-sm font-semibold text-brand-teal transition hover:text-brand-teal-dark">
                View
                <span aria-hidden>↗</span>
              </button>
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-4">
              <div className="flex items-center gap-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-coral text-white text-sm font-semibold">
                  MS
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Dr. Srinivasan shared Visit Notes</p>
                  <p className="text-xs text-slate-500">Sep 25, 2025 at 4:30 PM</p>
                </div>
              </div>
              <button className="inline-flex items-center gap-2 text-sm font-semibold text-brand-teal transition hover:text-brand-teal-dark">
                View
                <span aria-hidden>↗</span>
              </button>
            </div>
          </div>
        </section>

        <section className="mt-10 rounded-3xl bg-brand-teal p-8 text-white shadow-brand-lg">
          <h2 className="text-xl font-semibold">Share with Your Care Team</h2>
          <p className="mt-2 text-sm text-teal-50">
            Grant temporary or permanent access to specific documents for your providers, specialists, or family members.
          </p>
          <button className="mt-6 inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-teal shadow-sm transition hover:bg-brand-seafoam">
            Manage Sharing Permissions
          </button>
        </section>
      </div>
    </main>
  )
}
