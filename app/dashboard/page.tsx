import MainNav from '../components/MainNav'
import { QuickAccessGrid } from '../components/dashboard/QuickAccessGrid'
import { MedicationsSection } from '../components/dashboard/MedicationsSection'
import { AppointmentsSection } from '../components/dashboard/AppointmentsSection'
import { SymptomLogger } from '../components/dashboard/SymptomLogger'
import { LabResultsSection } from '../components/dashboard/LabResultsSection'
import { AIAgentHub } from '../components/dashboard/AIAgentHub'
import { EmergencyResponseCard } from '../components/dashboard/EmergencyResponseCard'

const biometrics = [
  {
    label: 'Resting Heart Rate',
    value: '62 bpm',
    change: '-3 bpm',
    status: 'Improving',
  },
  {
    label: 'Blood Pressure',
    value: '118/74 mmHg',
    change: '-6/-4 mmHg',
    status: 'On target',
  },
  {
    label: 'HRV (7-day avg)',
    value: '68 ms',
    change: '+5 ms',
    status: 'Resilient',
  },
  {
    label: 'LDL Cholesterol',
    value: '92 mg/dL',
    change: '-12 mg/dL',
    status: 'Trending down',
  },
  {
    label: 'Oxygen Saturation',
    value: '98%',
    change: '+1%',
    status: 'Stable',
  },
  {
    label: 'Glucose (fasting)',
    value: '92 mg/dL',
    change: '-6 mg/dL',
    status: 'Improving',
  },
  {
    label: 'Weight',
    value: '148 lb',
    change: '-1.2 lb',
    status: 'Progressing',
  },
  {
    label: 'Sleep Quality Score',
    value: '84 / 100',
    change: '+4 pts',
    status: 'Rested',
  },
]

const lifestyleInsights = [
  {
    title: 'Movement & Recovery',
    detail:
      'You met your movement targets on 5 of the last 7 days. Schedule active recovery tomorrow to stay in the optimal HRV zone.',
  },
  {
    title: 'Nutrition Pulse',
    detail:
      'Keep your Mediterranean meal cadence—fiber intake is up 18%. Add a plant-based protein to lunch for better glucose stability.',
  },
  {
    title: 'Sleep Rhythm',
    detail:
      'Average sleep duration hit 7h 25m. Maintain consistent wind-down routine to support cardiovascular recovery.',
  },
]

const carePlanTasks = [
  {
    title: '12-Minute Cardio Session',
    description: 'Guided zone 2 routine tailored to today’s readiness score.',
    action: 'Start Session',
  },
  {
    title: 'Medication Check-In',
    description: 'Confirm morning dosage of rosuvastatin and update any side effects.',
    action: 'Log Medication',
  },
  {
    title: 'Mindfulness Micro-break',
    description: '3-minute breathing exercise to maintain parasympathetic balance.',
    action: 'Begin Practice',
  },
]

const careTeam = [
  { name: 'Dr. Maya Srinivasan', role: 'Cardiologist', nextTouchpoint: 'Video visit • Oct 28' },
  { name: 'Elena Duarte', role: 'Behavioral Coach', nextTouchpoint: 'Message check-in • Tomorrow' },
  { name: 'Rahul Menon', role: 'Data Scientist', nextTouchpoint: 'Reviewing wearable sync • In progress' },
]

const integrations = [
  'Apple Health',
  'Fitbit Sense 2',
  'Garmin Forerunner',
  'Oura Ring Gen 3',
  'Quest Diagnostics',
  'Zoom Healthcare',
]

const timeline = [
  {
    time: '08:15',
    title: 'Morning Heart Check',
    description: 'Smart blood pressure cuff synced. Readings within personalized range.',
  },
  {
    time: '10:00',
    title: 'AI Insight Generated',
    description: 'Adaptive coaching suggested post-lunch walk to lower afternoon resting HR.',
  },
  {
    time: '13:30',
    title: 'Lab Result Posted',
    description: 'Quest Diagnostics uploaded lipid panel. LDL down 11%.',
  },
  {
    time: '18:45',
    title: 'Evening Routine',
    description: 'Mindfulness session logged with HRV improvement of +7 ms after practice.',
  },
]

export default function DashboardPage() {
  return (
    <main id="main-content" className="min-h-screen bg-brand-cream text-slate-800">
      <MainNav />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <header className="flex flex-col gap-6 rounded-3xl bg-white/80 p-8 shadow-sm shadow-teal-900/5 backdrop-blur md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-coral">Patient Dashboard</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900 md:text-4xl">Welcome back, Maya</h1>
            <p className="mt-4 max-w-2xl text-base text-slate-600">
              Your cardiovascular plan is adapting in real-time. Review today’s biometrics, check in with your care team, and stay ahead of risk with Cardivya’s AI-guided insights.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button className="inline-flex items-center justify-center rounded-full bg-brand-teal px-6 py-3 text-sm font-semibold text-white shadow-brand-lg transition-transform hover:-translate-y-0.5 hover:bg-brand-teal-dark">
              Calculate Today’s Risk
            </button>
            <button className="inline-flex items-center justify-center rounded-full border border-brand-coral-deep px-6 py-3 text-sm font-semibold text-brand-coral-deep transition-colors hover:bg-brand-blush">
              Share with Care Team
            </button>
          </div>
        </header>

        <QuickAccessGrid />

        <section className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {biometrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl bg-white p-6 shadow-sm shadow-teal-900/5 ring-1 ring-brand-seafoam"
            >
              <p className="text-sm font-medium text-slate-500">{metric.label}</p>
              <p className="mt-4 text-3xl font-semibold text-slate-900">{metric.value}</p>
              <p className="mt-2 text-sm font-semibold text-brand-teal">{metric.change}</p>
              <p className="mt-1 text-xs uppercase tracking-wide text-slate-400">{metric.status}</p>
            </div>
          ))}
        </section>

        <section className="mt-12 grid gap-6 lg:grid-cols-[2fr,1fr]">
          <div className="space-y-6">
            <div className="rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-slate-900">Lifestyle Rhythm</h2>
                <span className="rounded-full bg-brand-seafoam px-3 py-1 text-xs font-semibold text-brand-teal-dark">Optimal</span>
              </div>
              <div className="mt-6 space-y-4">
                {lifestyleInsights.map((insight) => (
                  <div key={insight.title} className="rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-5">
                    <h3 className="text-sm font-semibold text-brand-teal">{insight.title}</h3>
                    <p className="mt-2 text-sm text-slate-600">{insight.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
              <h2 className="text-xl font-semibold text-slate-900">Care Plan Actions</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {carePlanTasks.map((task) => (
                  <div key={task.title} className="flex flex-col justify-between rounded-2xl border border-brand-blush bg-brand-sand p-5">
                    <div>
                      <h3 className="text-sm font-semibold text-brand-coral-deep">{task.title}</h3>
                      <p className="mt-2 text-sm text-slate-600">{task.description}</p>
                    </div>
                    <button className="mt-4 inline-flex items-center justify-start gap-2 text-sm font-semibold text-brand-coral-deep transition-colors hover:text-brand-coral">
                      {task.action}
                      <span aria-hidden>→</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-3xl bg-brand-teal p-8 text-white shadow-brand-lg">
              <h2 className="text-xl font-semibold">Today’s Readiness</h2>
              <p className="mt-4 text-4xl font-semibold">87%</p>
              <p className="mt-2 text-sm text-teal-50">
                Based on HRV, sleep quality, and activity recovery. Perfect window for a moderate intensity workout.
              </p>
              <button className="mt-6 inline-flex items-center justify-center rounded-full bg-white/15 px-5 py-2 text-sm font-semibold text-white transition hover:bg-white/25">
                View Recommendation
              </button>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
              <h2 className="text-xl font-semibold text-slate-900">Care Team</h2>
              <ul className="mt-5 space-y-4">
                {careTeam.map((member) => (
                  <li key={member.name} className="rounded-2xl border border-brand-seafoam/70 p-4">
                    <p className="text-sm font-semibold text-slate-900">{member.name}</p>
                    <p className="text-xs uppercase tracking-wide text-slate-400">{member.role}</p>
                    <p className="mt-2 text-xs font-medium text-brand-teal">{member.nextTouchpoint}</p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </section>

        <MedicationsSection />

        <AppointmentsSection />

        <SymptomLogger />

        <LabResultsSection />

        <section className="mt-12 grid gap-6 lg:grid-cols-[1.5fr,1fr]">
          <div className="rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
            <h2 className="text-xl font-semibold text-slate-900">Today’s Timeline</h2>
            <div className="mt-6 space-y-6 border-l border-dashed border-teal-200 pl-6">
              {timeline.map((entry) => (
                <div key={entry.time} className="relative">
                  <span className="absolute -left-3 top-1.5 inline-flex h-3 w-3 rounded-full bg-brand-teal" aria-hidden />
                  <p className="text-xs font-semibold uppercase tracking-wide text-brand-teal">{entry.time}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">{entry.title}</p>
                  <p className="mt-1 text-sm text-slate-600">{entry.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
            <h2 className="text-xl font-semibold text-slate-900">Connected Integrations</h2>
            <p className="mt-2 text-sm text-slate-600">Real-time sync across wearables, labs, and telemedicine partners.</p>
            <ul className="mt-6 grid gap-3">
              {integrations.map((service) => (
                <li key={service} className="flex items-center justify-between rounded-2xl border border-brand-seafoam/70 bg-brand-foam px-4 py-3">
                  <span className="text-sm font-semibold text-slate-700">{service}</span>
                  <span className="text-xs font-semibold uppercase tracking-wide text-brand-teal">Live</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <AIAgentHub />

        <EmergencyResponseCard />

        <section className="mt-12 overflow-hidden rounded-3xl bg-brand-teal p-10 text-white shadow-brand-lg">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-teal-100">Next best step</p>
              <h2 className="mt-3 text-3xl font-semibold">Book your preventive cardiology visit</h2>
              <p className="mt-3 max-w-xl text-base text-teal-50">
                Secure a 30-minute appointment with your cardiologist to review updated labs, genomic risk, and behavior insights.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-teal shadow-sm transition hover:bg-brand-seafoam">
                Schedule Visit
              </button>
              <button className="inline-flex items-center justify-center rounded-full border border-white/70 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                Download Summary
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
