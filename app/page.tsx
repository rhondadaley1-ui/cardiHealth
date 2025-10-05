import MainNav from './components/MainNav'

const heroImageUrl =
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1600&q=80"

const featureHighlights = [
  {
    title: 'Enhanced Personalization',
    description:
      'Comprehensive health dashboard that unifies wearable, lab, and behavioral data to create a single view of your heart.',
  },
  {
    title: 'Real-Time Lab & Wearable Integration',
    description:
      'Bi-directional integrations with Apple Health, Google Fit, Fitbit, Garmin, Oura Ring, Quest Diagnostics, and LabCorp.',
  },
  {
    title: 'Psychological Profiling',
    description:
      'Adaptive coaching that learns your motivations and tailors interventions for sustainable behavior change.',
  },
  {
    title: 'Holistic Well-Being Plans',
    description:
      'AI-crafted meal plans, movement routines, and recovery protocols aligned with your cardiologist’s guidance.',
  },
  {
    title: 'Dynamic Adaptation',
    description:
      'Predictive analytics surface early warning signs and automatically adjust care plans in real time.',
  },
  {
    title: 'HIPAA Compliant & Secure',
    description:
      'End-to-end encryption, SOC 2 controls, and GDPR/CCPA alignment keep your cardiovascular data protected.',
  },
]

const integrationCategories = [
  {
    title: 'Wearables & Biometrics',
    items: ['Apple Health', 'Google Fit', 'Fitbit', 'Garmin', 'Oura Ring', 'Whoop'],
  },
  {
    title: 'EHR Systems',
    items: ['Epic', 'Cerner', 'Allscripts'],
  },
  {
    title: 'Diagnostics & Labs',
    items: ['Quest Diagnostics', 'LabCorp', 'Bioreference'],
  },
  {
    title: 'Telemedicine & Payments',
    items: ['Zoom Healthcare', 'Teladoc', 'Amwell', 'Stripe', 'PayPal'],
  },
]

const founderProfiles = [
  {
    name: 'Dr. Maya Srinivasan',
    role: 'Chief Medical Officer',
    bio: 'Cardiologist and digital therapeutics researcher focused on preventative cardiometabolic care.',
  },
  {
    name: 'Elena Duarte',
    role: 'Chief Experience Officer',
    bio: 'Behavioral scientist and human-centered designer specializing in habit formation and accessibility.',
  },
  {
    name: 'Rahul Menon',
    role: 'Chief Technology Officer',
    bio: 'Former lead of AI platforms at a Fortune 50 healthcare company with expertise in privacy-preserving ML.',
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F5F0] text-slate-800">
      <div className="relative">
        <MainNav />

        <section className="relative overflow-hidden" id="top">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroImageUrl})` }}
            role="presentation"
          />
          <div className="absolute inset-0 bg-slate-900/65" aria-hidden />
          <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-4 py-24 md:flex-row md:items-center md:py-32">
            <div className="max-w-2xl text-white">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-[#FCE8E6]">
                Your Heart's Intelligent Guardian
              </p>
              <h1 className="text-4xl font-semibold leading-tight text-white md:text-6xl">
                Heart Health, Personally Tailored
              </h1>
              <p className="mt-6 text-lg text-slate-100 md:text-xl">
                Personalized transformative cardiovascular health management powered by AI, clinical expertise,
                and compassionate coaching designed to help you stay ahead of risk.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#risk-calculator"
                  className="inline-flex items-center justify-center rounded-full bg-[#17B5B5] px-8 py-3 text-base font-semibold text-white shadow-lg shadow-teal-900/20 transition-transform hover:-translate-y-0.5 hover:bg-[#139292]"
                >
                  Calculate Your Risk
                </a>
                <a
                  href="#waitlist"
                  className="inline-flex items-center justify-center rounded-full border-2 border-[#F77B72] px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-[#F77B72]/10"
                >
                  Join the Waitlist
                </a>
              </div>
              <p className="mt-6 text-sm text-slate-200">
                HIPAA compliant • WCAG AA accessible • Backed by predictive AI and compassionate care teams
              </p>
            </div>
            <div className="grid flex-1 grid-cols-1 gap-4 rounded-2xl bg-white/10 p-6 backdrop-blur-md md:grid-cols-2">
              <div className="rounded-xl bg-white/90 p-6 text-slate-700">
                <p className="text-4xl font-semibold text-[#17B5B5]">86M</p>
                <p className="mt-2 text-sm">
                  Adults in the U.S. are living with high cholesterol that increases cardiovascular risk.
                </p>
              </div>
              <div className="rounded-xl bg-white/90 p-6 text-slate-700">
                <p className="text-4xl font-semibold text-[#17B5B5]">19.9M</p>
                <p className="mt-2 text-sm">
                  Lives lost globally to cardiovascular disease every year—85% due to heart attack or stroke.
                </p>
              </div>
              <div className="rounded-xl bg-white/90 p-6 text-slate-700 md:col-span-2">
                <p className="text-2xl font-semibold text-[#17B5B5]">We intervene before crisis strikes.</p>
                <p className="mt-2 text-sm">
                  Real-time insights, compassionate coaching, and clinician collaboration keep you on a sustainable
                  path to heart health.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="mx-auto max-w-4xl px-4 py-16" id="heart-whisperer">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#17B5B5]">The Heart Whisperer</p>
        <h2 className="mt-4 text-3xl font-semibold text-slate-900 md:text-4xl">
          Listening to subtle signals to transform cardiovascular outcomes
        </h2>
        <div className="mt-6 space-y-4 text-lg text-slate-700">
          <p>
            Cardivya translates complex biometric patterns into compassionate, actionable guidance. Our AI synthesizes
            diagnostics, lifestyle data, and clinical research to surface the whispers before they become alarms.
          </p>
          <p>
            Behavior scientists, cardiologists, and data ethicists co-created Cardivya to empower people living with
            chronic cardiovascular conditions as well as the clinicians who support them. We believe prevention is
            personal, and that every insight should feel like it was crafted just for you.
          </p>
        </div>
      </section>

      <section className="bg-white py-16" id="risk-calculator">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="text-3xl font-semibold text-slate-900">Breaking the Cycle</h3>
              <p className="mt-4 text-slate-700">
                Early detection and daily habit formation can reduce preventable cardiac events by up to 70%. Our risk
                engine adapts as your biomarkers, behaviors, and lab results change—guiding you toward measurable
                improvement week after week.
              </p>
              <ul className="mt-6 space-y-3 text-slate-700">
                <li>• AI-powered analytics predict emerging cardiovascular risk.</li>
                <li>• Personalized recommendations nudge sustainable lifestyle change.</li>
                <li>• Care teams collaborate via secure telemedicine integrations.</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-teal-100 bg-[#F5FDFD] p-8 shadow-sm">
              <h4 className="text-xl font-semibold text-[#17B5B5]">Cardivya Impact</h4>
              <dl className="mt-6 grid grid-cols-1 gap-6 text-slate-700 sm:grid-cols-2">
                <div>
                  <dt className="text-sm uppercase tracking-wide text-slate-500">Lab Sync</dt>
                  <dd className="mt-1 text-3xl font-semibold">Real Time</dd>
                </div>
                <div>
                  <dt className="text-sm uppercase tracking-wide text-slate-500">Clinician Alerts</dt>
                  <dd className="mt-1 text-3xl font-semibold">Proactive</dd>
                </div>
                <div>
                  <dt className="text-sm uppercase tracking-wide text-slate-500">Habit Journeys</dt>
                  <dd className="mt-1 text-3xl font-semibold">Personalized</dd>
                </div>
                <div>
                  <dt className="text-sm uppercase tracking-wide text-slate-500">Outcomes Focus</dt>
                  <dd className="mt-1 text-3xl font-semibold">Preventative</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16" id="ai-agents">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#17B5B5]">Your Heart, Your Way</p>
          <h3 className="mt-4 text-3xl font-semibold text-slate-900 md:text-4xl">
            Intelligent AI agents, compassionate coaches, measurable outcomes
          </h3>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featureHighlights.map((feature) => (
            <div key={feature.title} className="rounded-2xl border border-teal-100 bg-white p-6 shadow-sm">
              <h4 className="text-xl font-semibold text-slate-900">{feature.title}</h4>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#0F6F6F] py-16" id="integrations">
        <div className="mx-auto max-w-6xl px-4 text-white">
          <div className="md:flex md:items-start md:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#FCE8E6]">
                Connected Care Ecosystem
              </p>
              <h3 className="mt-4 text-3xl font-semibold md:text-4xl">
                Integrations that meet you and your clinicians where you are
              </h3>
              <p className="mt-4 text-slate-100">
                From home monitoring devices to hospital EHR systems and telemedicine, Cardivya orchestrates every data
                point securely to give you a complete, real-time picture of heart health.
              </p>
            </div>
            <div className="mt-8 grid flex-1 gap-6 rounded-3xl bg-white/10 p-6 text-slate-900 backdrop-blur md:mt-0 md:grid-cols-2">
              {integrationCategories.map((category) => (
                <div key={category.title} className="rounded-2xl bg-white/90 p-5">
                  <h4 className="text-lg font-semibold text-[#17B5B5]">{category.title}</h4>
                  <ul className="mt-3 space-y-2 text-sm text-slate-700">
                    {category.items.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16" id="blog">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="text-3xl font-semibold text-slate-900">Compliance & Trust</h3>
            <p className="mt-4 text-slate-700">
              Healthcare demands uncompromising trust. Cardivya is designed to exceed global privacy and security
              benchmarks while maintaining delightful, accessible experiences for every patient and clinician.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {["HIPAA", "GDPR", "CCPA", "SOC 2", "WCAG AA"].map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-[#17B5B5] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#0F6F6F]"
                >
                  {badge} Ready
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-[#F8B0A8] bg-[#FFF8F7] p-8 shadow-sm">
            <h4 className="text-xl font-semibold text-[#E66D64]">Behavior Change That Lasts</h4>
            <p className="mt-3 text-sm text-slate-700">
              Achievement systems, micro-celebrations, and collaborative care plans keep you motivated. Earn milestones
              for consistent medication adherence, movement, and restorative sleep while your care team tracks progress
              in real time.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16" id="founders">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#17B5B5]">Meet the Founders</p>
            <h3 className="mt-4 text-3xl font-semibold text-slate-900 md:text-4xl">
              Bridging clinical precision with human-centered design
            </h3>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {founderProfiles.map((founder) => (
              <div key={founder.name} className="rounded-3xl border border-teal-100 bg-[#F5FDFD] p-6 shadow-sm">
                <h4 className="text-xl font-semibold text-slate-900">{founder.name}</h4>
                <p className="mt-2 text-sm font-medium text-[#17B5B5]">{founder.role}</p>
                <p className="mt-4 text-sm text-slate-700">{founder.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16" id="waitlist">
        <div className="mx-auto max-w-5xl rounded-3xl bg-[#17B5B5] px-6 py-12 text-white shadow-xl">
          <div className="mx-auto max-w-3xl text-center">
            <h3 className="text-3xl font-semibold md:text-4xl">Join the Cardivya Waitlist</h3>
            <p className="mt-4 text-lg text-teal-50">
              Be the first to experience our personalized cardiovascular journeys, from smart risk scoring to telemedicine
              visits with your care team.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <a
                href="mailto:hello@cardivya.com"
                className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-base font-semibold text-[#17B5B5] shadow-sm transition-transform hover:-translate-y-0.5"
              >
                Email Our Team
              </a>
              <a
                href="https://cardivya.com"
                className="inline-flex items-center justify-center rounded-full border-2 border-white px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-white/10"
              >
                Explore Product Vision
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-teal-100 bg-white py-12" id="sign-in">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <a className="text-2xl font-semibold text-[#17B5B5]" href="#top">
                Cardivya
              </a>
              <p className="mt-3 text-sm text-slate-600">Your Heart&apos;s Intelligent Guardian</p>
              <p className="mt-4 text-xs text-slate-500">© {new Date().getFullYear()} Cardivya. All rights reserved.</p>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm text-slate-600">
              <div className="space-y-2">
                <a href="#blog" className="block hover:text-[#17B5B5]">
                  Blog
                </a>
                <a href="#risk-calculator" className="block hover:text-[#17B5B5]">
                  Risk Calculator
                </a>
                <a href="#integrations" className="block hover:text-[#17B5B5]">
                  Integrations
                </a>
                <a href="#ai-agents" className="block hover:text-[#17B5B5]">
                  AI Agents
                </a>
              </div>
              <div className="space-y-2">
                <a href="#founders" className="block hover:text-[#17B5B5]">
                  Meet the Founders
                </a>
                <a href="#waitlist" className="block hover:text-[#17B5B5]">
                  Join Waitlist
                </a>
                <a href="/api/health" className="block hover:text-[#17B5B5]">
                  API Health
                </a>
                <a href="https://github.com/dhstx/cardiHealth" className="block hover:text-[#17B5B5]">
                  GitHub
                </a>
              </div>
            </div>
            <div className="space-y-3 text-sm text-slate-600">
              <p className="font-semibold text-slate-900">Compliance</p>
              <p>HIPAA • GDPR • CCPA • SOC 2 • WCAG AA</p>
              <div className="flex flex-wrap gap-3 text-xs text-slate-500">
                <a href="/privacy" className="hover:text-[#17B5B5]">
                  Privacy Policy
                </a>
                <a href="/terms" className="hover:text-[#17B5B5]">
                  Terms of Service
                </a>
                <a href="mailto:security@cardivya.com" className="hover:text-[#17B5B5]">
                  security@cardivya.com
                </a>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span aria-hidden>🎙️</span>
                <span id="podcast">Podcast coming soon — stories of courage, care, and cardiac breakthroughs.</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
