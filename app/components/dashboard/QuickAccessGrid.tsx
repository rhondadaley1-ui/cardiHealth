import Link from 'next/link'

const shortcuts = [
  { title: 'Vitals Tracker', icon: '📊', description: 'Live biometrics and personalized thresholds.', href: '/dashboard#vitals' },
  { title: 'Medications', icon: '💊', description: 'Doses, refills, and adherence coaching.', href: '/dashboard#medications' },
  { title: 'Appointments', icon: '📅', description: 'Manage upcoming visits and reminders.', href: '/dashboard#appointments' },
  { title: 'Symptoms', icon: '🩺', description: 'Log new symptoms with AI pattern detection.', href: '/dashboard#symptoms' },
  { title: 'Lab Results', icon: '🧪', description: 'Trends and interpretations for every biomarker.', href: '/dashboard#labs' },
  { title: 'Documents', icon: '📄', description: 'Secure storage for records, imaging, and notes.', href: '/documents' },
  { title: 'Education', icon: '📚', description: 'Courses and guides tailored to your profile.', href: '/education' },
  { title: 'Nutrition', icon: '🥗', description: 'Meal plans and macro tracking aligned to goals.', href: '/nutrition' },
  { title: 'Exercise', icon: '🏃', description: 'Adaptive workouts and recovery recommendations.', href: '/exercise' },
  { title: 'Telemedicine', icon: '📞', description: 'Join virtual visits with your care team.', href: '/dashboard#telemedicine' },
  { title: 'Community', icon: '👥', description: 'Peer support groups and moderated forums.', href: '/community' },
  { title: 'Emergency', icon: '🚨', description: 'SOS tools and emergency response plan.', href: '/dashboard#emergency' },
  { title: 'Settings', icon: '⚙️', description: 'Control devices, privacy, and notifications.', href: '/settings' },
  { title: 'Reports', icon: '📊', description: 'Generate summaries for providers and insurers.', href: '/reports' },
  { title: 'Goals', icon: '🎯', description: 'Track milestones and weekly commitments.', href: '/goals' },
  { title: 'Achievements', icon: '🏆', description: 'Celebrate streaks and new cardiovascular wins.', href: '/goals#achievements' },
]

export function QuickAccessGrid() {
  return (
    <section className="mt-12">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-coral">Quick Access</p>
          <h2 className="mt-3 text-2xl font-semibold text-slate-900">Your Heart, Your Way</h2>
        </div>
        <button className="hidden rounded-full border border-brand-coral-deep px-4 py-2 text-sm font-semibold text-brand-coral-deep transition-colors hover:bg-brand-blush/80 hover:text-brand-coral md:inline-flex">
          Customize Shortcuts
        </button>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {shortcuts.map((shortcut) => (
          <Link
            key={shortcut.title}
            href={shortcut.href}
            className="group flex h-full flex-col justify-between rounded-2xl border border-brand-seafoam/70 bg-white p-5 shadow-sm shadow-teal-900/5 transition hover:-translate-y-1 hover:border-brand-teal hover:shadow-brand-lg"
          >
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-foam text-xl" aria-hidden>
                {shortcut.icon}
              </span>
              <h3 className="mt-4 text-base font-semibold text-slate-900">{shortcut.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{shortcut.description}</p>
            </div>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-teal transition group-hover:text-brand-teal-dark">
              Open
              <span aria-hidden>↗</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
