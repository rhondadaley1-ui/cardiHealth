import type { Metadata } from 'next'
import MainNav from '../components/MainNav'

const articles = [
  {
    title: 'How Cardivya Detects Silent Cardiovascular Risk',
    description:
      'Explore how multi-signal analytics unite lab work, wearable data, and behavioral markers to surface early warning signs.',
    tag: 'Clinical Insight',
  },
  {
    title: 'Designing Compassionate AI for Heart Health',
    description:
      'Our human-centered design playbook for building trust, agency, and accessibility into every patient interaction.',
    tag: 'Design Strategy',
  },
  {
    title: 'Integrating Wearables and EHRs Securely',
    description:
      'A deep dive into our interoperability approach, FHIR-first architecture, and compliance guardrails.',
    tag: 'Engineering',
  },
]

export const metadata: Metadata = {
  title: 'Cardivya Blog',
  description: 'Stories and insights from the team building the future of personalized cardiovascular care.',
}

export default function BlogPage() {
  return (
    <main id="main-content" className="min-h-screen bg-brand-cream text-slate-800">
      <MainNav />
      <section className="mx-auto max-w-5xl px-4 py-16">
        <header className="rounded-3xl bg-white px-8 py-12 shadow-brand-lg">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-teal">Cardivya Journal</p>
          <h1 className="mt-4 text-3xl font-semibold text-slate-900 md:text-4xl">Stories from the heart intelligence lab</h1>
          <p className="mt-4 max-w-3xl text-base text-slate-600">
            Subscribe to conversations with cardiologists, behavioral scientists, and technologists crafting equitable,
            preventative cardiovascular care.
          </p>
        </header>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {articles.map((article) => (
            <article key={article.title} className="flex h-full flex-col justify-between rounded-3xl border border-brand-seafoam bg-white p-6 shadow-sm">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-teal">{article.tag}</span>
                <h2 className="mt-3 text-xl font-semibold text-slate-900">{article.title}</h2>
                <p className="mt-3 text-sm text-slate-600">{article.description}</p>
              </div>
              <p className="mt-6 text-sm font-semibold text-brand-teal">Full article coming soon</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
