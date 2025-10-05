const shortcuts = [
  { title: 'Vitals Tracker', icon: '📊', description: 'Live biometrics and personalized thresholds.' },
  { title: 'Medications', icon: '💊', description: 'Doses, refills, and adherence coaching.' },
  { title: 'Appointments', icon: '📅', description: 'Manage upcoming visits and reminders.' },
  { title: 'Symptoms', icon: '🩺', description: 'Log new symptoms with AI pattern detection.' },
  { title: 'Lab Results', icon: '🧪', description: 'Trends and interpretations for every biomarker.' },
  { title: 'Documents', icon: '📄', description: 'Secure storage for records, imaging, and notes.' },
  { title: 'Education', icon: '📚', description: 'Courses and guides tailored to your profile.' },
  { title: 'Nutrition', icon: '🥗', description: 'Meal plans and macro tracking aligned to goals.' },
  { title: 'Exercise', icon: '🏃', description: 'Adaptive workouts and recovery recommendations.' },
  { title: 'Telemedicine', icon: '📞', description: 'Join virtual visits with your care team.' },
  { title: 'Community', icon: '👥', description: 'Peer support groups and moderated forums.' },
  { title: 'Emergency', icon: '🚨', description: 'SOS tools and emergency response plan.' },
  { title: 'Settings', icon: '⚙️', description: 'Control devices, privacy, and notifications.' },
  { title: 'Reports', icon: '📊', description: 'Generate summaries for providers and insurers.' },
  { title: 'Goals', icon: '🎯', description: 'Track milestones and weekly commitments.' },
  { title: 'Achievements', icon: '🏆', description: 'Celebrate streaks and new cardiovascular wins.' },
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
          <div
            key={shortcut.title}
            className="group flex h-full flex-col justify-between rounded-2xl border border-brand-seafoam/70 bg-white p-5 shadow-sm shadow-teal-900/5 transition hover:-translate-y-1 hover:border-brand-teal hover:shadow-brand-lg"
          >
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-foam text-xl" aria-hidden>
                {shortcut.icon}
              </span>
              <h3 className="mt-4 text-base font-semibold text-slate-900">{shortcut.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{shortcut.description}</p>
            </div>
            <button className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-teal transition group-hover:text-brand-teal-dark">
              Open
              <span aria-hidden>↗</span>
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
