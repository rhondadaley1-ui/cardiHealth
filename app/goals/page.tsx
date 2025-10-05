import MainNav from '../components/MainNav'

const activeGoals = [
  {
    title: 'Lower LDL to <100 mg/dL',
    category: 'Labs',
    current: 92,
    target: 100,
    unit: 'mg/dL',
    progress: 92,
    deadline: 'Nov 1, 2025',
    icon: '🧪',
  },
  {
    title: 'Exercise 150 min/week',
    category: 'Fitness',
    current: 165,
    target: 150,
    unit: 'min',
    progress: 100,
    deadline: 'Ongoing',
    icon: '🏃',
  },
  {
    title: 'Medication Adherence 95%',
    category: 'Medications',
    current: 93,
    target: 95,
    unit: '%',
    progress: 98,
    deadline: 'Ongoing',
    icon: '💊',
  },
  {
    title: 'Reduce Sodium to <1600mg',
    category: 'Nutrition',
    current: 1240,
    target: 1600,
    unit: 'mg',
    progress: 100,
    deadline: 'Ongoing',
    icon: '🥗',
  },
]

const achievements = [
  {
    title: '30-Day Streak',
    description: 'Logged medications for 30 consecutive days',
    date: 'Oct 1, 2025',
    icon: '🔥',
    rarity: 'Gold',
  },
  {
    title: 'Heart Health Champion',
    description: 'Completed all weekly health goals for 4 weeks',
    date: 'Sep 28, 2025',
    icon: '🏆',
    rarity: 'Gold',
  },
  {
    title: 'Lab Star',
    description: 'LDL dropped below 100 mg/dL',
    date: 'Oct 3, 2025',
    icon: '⭐',
    rarity: 'Silver',
  },
  {
    title: 'Fitness Milestone',
    description: 'Completed 50 workouts',
    date: 'Sep 15, 2025',
    icon: '💪',
    rarity: 'Silver',
  },
  {
    title: 'Community Contributor',
    description: 'Posted 10 helpful comments',
    date: 'Sep 10, 2025',
    icon: '🤝',
    rarity: 'Bronze',
  },
  {
    title: 'Early Bird',
    description: 'Logged morning vitals 7 days in a row',
    date: 'Aug 25, 2025',
    icon: '🌅',
    rarity: 'Bronze',
  },
]

const milestones = [
  { title: '100 Days on Cardivya', date: 'Oct 15, 2025', progress: 87 },
  { title: '1000 Active Minutes', date: 'Oct 20, 2025', progress: 76 },
  { title: '6-Month Anniversary', date: 'Dec 1, 2025', progress: 45 },
]

export default function GoalsPage() {
  return (
    <main id="main-content" className="min-h-screen bg-brand-cream text-slate-800">
      <MainNav />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <header className="flex flex-col gap-6 rounded-3xl bg-white/80 p-8 shadow-sm shadow-teal-900/5 backdrop-blur md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-coral">Goals & Achievements</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900 md:text-4xl">Track Your Progress</h1>
            <p className="mt-4 max-w-2xl text-base text-slate-600">
              Set health goals, celebrate milestones, and earn achievement badges as you improve your cardiovascular health.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button className="inline-flex items-center justify-center rounded-full bg-brand-teal px-6 py-3 text-sm font-semibold text-white shadow-brand-lg transition-transform hover:-translate-y-0.5 hover:bg-brand-teal-dark">
              Set New Goal
            </button>
            <button className="inline-flex items-center justify-center rounded-full border border-brand-coral-deep px-6 py-3 text-sm font-semibold text-brand-coral-deep transition-colors hover:bg-brand-blush">
              View All Badges
            </button>
          </div>
        </header>

        <section className="mt-10 grid gap-6 lg:grid-cols-[2fr,1fr]">
          <div className="space-y-6">
            <div className="rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
              <h2 className="text-xl font-semibold text-slate-900">Active Goals</h2>
              <div className="mt-6 space-y-4">
                {activeGoals.map((goal) => (
                  <div key={goal.title} className="rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-5">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <span className="inline-flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-white text-2xl">
                          {goal.icon}
                        </span>
                        <div>
                          <h3 className="text-base font-semibold text-slate-900">{goal.title}</h3>
                          <p className="mt-1 text-xs text-slate-500">
                            {goal.category} • {goal.deadline}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full bg-brand-teal/10 px-3 py-1 text-xs font-semibold text-brand-teal">
                        {goal.progress}%
                      </span>
                    </div>
                    <div className="mt-4 flex items-center justify-between text-sm">
                      <span className="text-slate-600">
                        Current: {goal.current} {goal.unit}
                      </span>
                      <span className="font-semibold text-brand-teal">
                        Target: {goal.target} {goal.unit}
                      </span>
                    </div>
                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-brand-seafoam">
                      <div
                        className="h-full rounded-full bg-brand-teal transition-all"
                        style={{ width: `${goal.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
              <h2 className="text-xl font-semibold text-slate-900">Recent Achievements</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {achievements.map((achievement) => (
                  <div
                    key={achievement.title}
                    className="rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-5 transition hover:-translate-y-1 hover:border-brand-teal hover:shadow-brand-lg"
                  >
                    <div className="flex items-start justify-between">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-2xl">
                        {achievement.icon}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          achievement.rarity === 'Gold'
                            ? 'bg-yellow-100 text-yellow-700'
                            : achievement.rarity === 'Silver'
                            ? 'bg-gray-100 text-gray-700'
                            : 'bg-orange-100 text-orange-700'
                        }`}
                      >
                        {achievement.rarity}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-slate-900">{achievement.title}</h3>
                    <p className="mt-2 text-sm text-slate-600">{achievement.description}</p>
                    <p className="mt-3 text-xs text-slate-500">Earned {achievement.date}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-3xl bg-brand-teal p-6 text-white shadow-brand-lg">
              <h2 className="text-lg font-semibold">Your Stats</h2>
              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Total Achievements</span>
                  <span className="text-2xl font-semibold">12</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Active Goals</span>
                  <span className="text-2xl font-semibold">4</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Current Streak</span>
                  <span className="text-2xl font-semibold">30 days</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Longest Streak</span>
                  <span className="text-2xl font-semibold">45 days</span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-sm shadow-teal-900/5">
              <h3 className="text-lg font-semibold text-slate-900">Upcoming Milestones</h3>
              <div className="mt-4 space-y-4">
                {milestones.map((milestone) => (
                  <div key={milestone.title} className="rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-4">
                    <p className="text-sm font-semibold text-slate-900">{milestone.title}</p>
                    <p className="mt-1 text-xs text-slate-500">{milestone.date}</p>
                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-brand-seafoam">
                      <div
                        className="h-full rounded-full bg-brand-teal transition-all"
                        style={{ width: `${milestone.progress}%` }}
                      />
                    </div>
                    <p className="mt-2 text-xs text-brand-teal">{milestone.progress}% complete</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-sm shadow-teal-900/5">
              <h3 className="text-lg font-semibold text-slate-900">Weekly Challenge</h3>
              <div className="mt-4 rounded-2xl border border-brand-coral/30 bg-brand-blush p-4">
                <p className="text-sm font-semibold text-brand-coral-deep">Log 5 Workouts This Week</p>
                <p className="mt-2 text-xs text-slate-600">Complete 5 exercise sessions to earn a bonus badge</p>
                <div className="mt-4 flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className={`h-8 w-8 rounded-full ${i <= 3 ? 'bg-brand-coral' : 'bg-brand-seafoam'} flex items-center justify-center text-xs font-semibold text-white`}
                    >
                      {i <= 3 ? '✓' : i}
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-brand-coral-deep">3 of 5 complete • 2 days left</p>
              </div>
            </div>
          </aside>
        </section>

        <section className="mt-10 rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
          <h2 className="text-xl font-semibold text-slate-900">Leaderboard</h2>
          <p className="mt-2 text-sm text-slate-600">
            See how you compare with other Cardivya users (anonymized)
          </p>
          <div className="mt-6 space-y-3">
            {[
              { rank: 1, name: 'You', points: 2450, badge: '🥇' },
              { rank: 2, name: 'User #8472', points: 2380, badge: '🥈' },
              { rank: 3, name: 'User #3291', points: 2310, badge: '🥉' },
              { rank: 4, name: 'User #5647', points: 2280, badge: '' },
              { rank: 5, name: 'User #9123', points: 2250, badge: '' },
            ].map((user) => (
              <div
                key={user.rank}
                className={`flex items-center justify-between rounded-2xl border p-4 ${
                  user.name === 'You'
                    ? 'border-brand-teal bg-brand-seafoam/30'
                    : 'border-brand-seafoam/70 bg-brand-foam'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className="text-lg font-semibold text-slate-900">
                    {user.badge || `#${user.rank}`}
                  </span>
                  <span className={`text-sm font-semibold ${user.name === 'You' ? 'text-brand-teal' : 'text-slate-900'}`}>
                    {user.name}
                  </span>
                </div>
                <span className="text-sm font-semibold text-brand-teal">{user.points} pts</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
