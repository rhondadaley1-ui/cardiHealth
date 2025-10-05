import type { Metadata } from 'next'
import MainNav from '../components/MainNav'

export const metadata: Metadata = {
  title: 'Privacy Policy — Cardivya',
  description: 'How Cardivya protects patient privacy, governs data usage, and supports HIPAA, GDPR, and CCPA compliance.',
}

export default function PrivacyPolicyPage() {
  return (
    <main id="main-content" className="min-h-screen bg-brand-cream text-slate-800">
      <MainNav />
      <section className="mx-auto max-w-4xl px-4 py-16">
        <div className="space-y-8 rounded-3xl bg-white px-8 py-12 shadow-brand-lg">
          <header>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-teal">Privacy</p>
            <h1 className="mt-4 text-3xl font-semibold text-slate-900">Protecting every heartbeat of data</h1>
            <p className="mt-4 text-base text-slate-600">
              Cardivya encrypts patient information in transit and at rest, with access governed by role-based controls,
              audit logging, and annual third-party assessments. This summary is not a legal contract but outlines our
              commitments.
            </p>
          </header>
          <section className="space-y-4 text-sm leading-relaxed text-slate-700">
            <h2 className="text-lg font-semibold text-slate-900">Data collection</h2>
            <p>
              We collect only the information required to deliver cardiovascular insights: biometric readings, lab
              results, clinician notes, and engagement signals. Cardivya never sells personal health information.
            </p>
            <h2 className="pt-4 text-lg font-semibold text-slate-900">Usage & retention</h2>
            <p>
              Data powers personalized journeys, risk detection, and care team collaboration. We retain records according
              to HIPAA and regional regulations, deleting or anonymizing data upon request when legally permissible.
            </p>
            <h2 className="pt-4 text-lg font-semibold text-slate-900">Your rights</h2>
            <p>
              Patients may request exports, corrections, or deletion of their data by emailing privacy@cardivya.com. EU
              and UK residents can appoint a Data Protection Officer through our GDPR portal.
            </p>
          </section>
          <p className="text-xs text-slate-500">
            Effective date: January 12, 2024. For contractual agreements please contact legal@cardivya.com.
          </p>
        </div>
      </section>
    </main>
  )
}
