import type { Metadata } from 'next'
import MainNav from '../components/MainNav'

export const metadata: Metadata = {
  title: 'Terms of Service — Cardivya',
  description: 'Understand the use of the Cardivya platform, responsibilities, and clinical coordination agreements.',
}

export default function TermsPage() {
  return (
    <main id="main-content" className="min-h-screen bg-brand-cream text-slate-800">
      <MainNav />
      <section className="mx-auto max-w-4xl px-4 py-16">
        <div className="space-y-8 rounded-3xl bg-white px-8 py-12 shadow-brand-lg">
          <header>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-teal">Terms</p>
            <h1 className="mt-4 text-3xl font-semibold text-slate-900">Guiding principles for using Cardivya</h1>
            <p className="mt-4 text-base text-slate-600">
              Cardivya partners with licensed clinicians and healthcare organizations. These terms summarize platform
              usage, responsibilities, and limitations. Full contracts are provided during onboarding.
            </p>
          </header>
          <section className="space-y-4 text-sm leading-relaxed text-slate-700">
            <h2 className="text-lg font-semibold text-slate-900">Clinical collaboration</h2>
            <p>
              Cardivya augments care teams—it does not replace medical judgment. Providers remain responsible for
              diagnoses, prescriptions, and emergency care decisions.
            </p>
            <h2 className="pt-4 text-lg font-semibold text-slate-900">Account security</h2>
            <p>
              Users must protect login credentials, enable multi-factor authentication, and report suspected breaches to
              security@cardivya.com within 24 hours.
            </p>
            <h2 className="pt-4 text-lg font-semibold text-slate-900">Acceptable use</h2>
            <p>
              Do not upload PHI without appropriate agreements, interfere with system integrity, or attempt to reverse
              engineer the platform. Violations may result in access suspension.
            </p>
          </section>
          <p className="text-xs text-slate-500">Effective date: January 12, 2024.</p>
        </div>
      </section>
    </main>
  )
}
