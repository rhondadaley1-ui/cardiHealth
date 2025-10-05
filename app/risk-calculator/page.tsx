import type { Metadata } from 'next'
import MainNav from '../components/MainNav'
import RiskCalculatorForm from '../components/RiskCalculatorForm'

export const metadata: Metadata = {
  title: 'Cardivya Risk Calculator',
  description: 'Estimate your cardiovascular risk profile with Cardivya’s AI-informed heuristic model.',
}

export default function RiskCalculatorPage() {
  return (
    <main id="main-content" className="min-h-screen bg-brand-cream text-slate-800">
      <MainNav />
      <section className="mx-auto max-w-5xl px-4 py-16">
        <div className="rounded-3xl bg-brand-teal-deep px-8 py-12 text-white shadow-brand-lg">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-blush">Risk Calculator</p>
          <h1 className="mt-4 text-3xl font-semibold md:text-4xl">Understand your heart’s trajectory</h1>
          <p className="mt-4 max-w-3xl text-base text-teal-50">
            Cardivya blends guideline-based scoring with compassionate coaching. Share a few biometrics to preview how we
            personalize insights, then sync your wearable and lab data for full precision inside the platform.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-teal-100">
            <span className="rounded-full bg-white/10 px-3 py-1 font-semibold text-white">HIPAA Ready</span>
            <span className="rounded-full bg-white/10 px-3 py-1 font-semibold text-white">WCAG AA Accessible</span>
            <span className="rounded-full bg-white/10 px-3 py-1 font-semibold text-white">Data encrypted in transit</span>
          </div>
        </div>
        <div className="mt-12">
          <RiskCalculatorForm />
        </div>
      </section>
    </main>
  )
}
