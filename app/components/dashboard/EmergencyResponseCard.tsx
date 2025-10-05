const contacts = [
  { name: '911 • Emergency Services', detail: 'Location data shared automatically' },
  { name: 'Priya Menon', detail: 'Partner • +1 (415) 555-1942' },
  { name: 'Dr. Maya Srinivasan', detail: 'Cardiologist • Cardivya Network' },
]

export function EmergencyResponseCard() {
  return (
    <section className="mt-12 rounded-3xl bg-gradient-to-br from-rose-500 via-brand-coral-deep to-rose-600 p-8 text-white shadow-brand-lg">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-rose-100">Emergency readiness</p>
          <h2 className="mt-3 text-3xl font-semibold">Immediate support when seconds matter</h2>
          <p className="mt-3 text-sm text-rose-50">
            Activate SOS to call emergency services, share vitals in real time, and alert your contacts and care team. Our Emergency Responder agent guides every step.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-rose-600 shadow-sm transition hover:bg-rose-50">
              Press SOS
            </button>
            <button className="inline-flex items-center justify-center rounded-full border border-white/70 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              Update Plan
            </button>
          </div>
        </div>
        <div className="w-full max-w-md rounded-3xl bg-white/10 p-6 backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-wide text-rose-100">Alert sequence</p>
          <ul className="mt-4 space-y-3">
            {contacts.map((contact) => (
              <li key={contact.name} className="rounded-2xl bg-white/15 px-4 py-3">
                <p className="text-sm font-semibold">{contact.name}</p>
                <p className="mt-1 text-xs text-rose-50">{contact.detail}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-rose-100">GPS and medication list are shared securely with first responders.</p>
        </div>
      </div>
    </section>
  )
}
