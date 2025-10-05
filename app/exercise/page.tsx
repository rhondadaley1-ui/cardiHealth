import MainNav from '../components/MainNav'

const todaysWorkout = {
  title: 'Zone 2 Cardio + Mobility',
  duration: '35 minutes',
  readinessScore: 87,
  exercises: [
    { name: 'Warm-up Walk', duration: '5 min', heartRate: '100-110 bpm' },
    { name: 'Zone 2 Cycling', duration: '20 min', heartRate: '120-135 bpm' },
    { name: 'Hip Mobility Routine', duration: '8 min', heartRate: 'Recovery' },
    { name: 'Cool-down Stretch', duration: '2 min', heartRate: 'Recovery' },
  ],
}

const weeklyActivity = [
  { day: 'Mon', minutes: 45, completed: true },
  { day: 'Tue', minutes: 30, completed: true },
  { day: 'Wed', minutes: 0, completed: false },
  { day: 'Thu', minutes: 35, completed: true },
  { day: 'Fri', minutes: 0, completed: false },
  { day: 'Sat', minutes: 0, completed: false },
  { day: 'Sun', minutes: 0, completed: false },
]

const programs = [
  {
    title: 'Beginner Cardio',
    icon: '🚶',
    weeks: 8,
    workouts: 24,
    description: 'Build aerobic base with walking and light cycling',
  },
  {
    title: 'Strength for Heart Health',
    icon: '💪',
    weeks: 12,
    workouts: 36,
    description: 'Resistance training to support cardiovascular function',
  },
  {
    title: 'Flexibility & Mobility',
    icon: '🧘',
    weeks: 6,
    workouts: 18,
    description: 'Improve range of motion and reduce injury risk',
  },
]

const heartRateZones = [
  { zone: 'Zone 1', range: '90-110 bpm', purpose: 'Recovery & warm-up', color: 'bg-blue-500' },
  { zone: 'Zone 2', range: '110-135 bpm', purpose: 'Aerobic base building', color: 'bg-green-500' },
  { zone: 'Zone 3', range: '135-155 bpm', purpose: 'Tempo training', color: 'bg-yellow-500' },
  { zone: 'Zone 4', range: '155-175 bpm', purpose: 'Threshold work', color: 'bg-orange-500' },
  { zone: 'Zone 5', range: '175+ bpm', purpose: 'Max effort (avoid)', color: 'bg-red-500' },
]

export default function ExercisePage() {
  return (
    <main id="main-content" className="min-h-screen bg-brand-cream text-slate-800">
      <MainNav />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <header className="flex flex-col gap-6 rounded-3xl bg-white/80 p-8 shadow-sm shadow-teal-900/5 backdrop-blur md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-coral">Exercise</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900 md:text-4xl">Adaptive Fitness Programs</h1>
            <p className="mt-4 max-w-2xl text-base text-slate-600">
              Workouts synced to your readiness score, heart rate zones, and cardiovascular goals.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button className="inline-flex items-center justify-center rounded-full bg-brand-teal px-6 py-3 text-sm font-semibold text-white shadow-brand-lg transition-transform hover:-translate-y-0.5 hover:bg-brand-teal-dark">
              Start Workout
            </button>
            <button className="inline-flex items-center justify-center rounded-full border border-brand-coral-deep px-6 py-3 text-sm font-semibold text-brand-coral-deep transition-colors hover:bg-brand-blush">
              Log Activity
            </button>
          </div>
        </header>

        <section className="mt-10 grid gap-6 lg:grid-cols-[2fr,1fr]">
          <div className="space-y-6">
            <div className="rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-coral">Today's Workout</p>
                  <h2 className="mt-3 text-2xl font-semibold text-slate-900">{todaysWorkout.title}</h2>
                  <p className="mt-2 text-sm text-slate-600">Duration: {todaysWorkout.duration}</p>
                </div>
                <span className="rounded-full bg-brand-seafoam px-4 py-2 text-sm font-semibold text-brand-teal-dark">
                  Readiness: {todaysWorkout.readinessScore}%
                </span>
              </div>
              <div className="mt-6 space-y-3">
                {todaysWorkout.exercises.map((exercise, index) => (
                  <div key={exercise.name} className="flex items-center gap-4 rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-teal text-sm font-semibold text-white">
                      {index + 1}
                    </span>
                    <div className="flex-1">
                      <p className="text-base font-semibold text-slate-900">{exercise.name}</p>
                      <div className="mt-1 flex items-center gap-4 text-xs text-slate-500">
                        <span>⏱️ {exercise.duration}</span>
                        <span>❤️ {exercise.heartRate}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-brand-teal px-6 py-3 text-sm font-semibold text-white shadow-brand-lg transition hover:-translate-y-0.5 hover:bg-brand-teal-dark">
                Begin Workout
              </button>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
              <h2 className="text-xl font-semibold text-slate-900">Exercise Programs</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {programs.map((program) => (
                  <div
                    key={program.title}
                    className="rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-5 transition hover:-translate-y-1 hover:border-brand-teal hover:shadow-brand-lg"
                  >
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-2xl">
                      {program.icon}
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-slate-900">{program.title}</h3>
                    <p className="mt-2 text-sm text-slate-600">{program.description}</p>
                    <div className="mt-3 flex items-center gap-4 text-xs text-slate-500">
                      <span>{program.weeks} weeks</span>
                      <span>•</span>
                      <span>{program.workouts} workouts</span>
                    </div>
                    <button className="mt-4 inline-flex w-full items-center justify-center rounded-full border border-brand-teal px-4 py-2 text-sm font-semibold text-brand-teal transition hover:bg-brand-seafoam">
                      Start Program
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-3xl bg-brand-teal p-6 text-white shadow-brand-lg">
              <h2 className="text-lg font-semibold">This Week</h2>
              <div className="mt-4 flex items-end justify-between gap-2">
                {weeklyActivity.map((day) => (
                  <div key={day.day} className="flex flex-col items-center gap-2">
                    <div className="relative h-16 w-8">
                      <div className="absolute bottom-0 w-full rounded-t-lg bg-white/20" style={{ height: '100%' }} />
                      <div
                        className={`absolute bottom-0 w-full rounded-t-lg transition-all ${day.completed ? 'bg-white' : 'bg-white/40'}`}
                        style={{ height: `${(day.minutes / 45) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs font-semibold">{day.day}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span>Total active minutes</span>
                  <span className="font-semibold">110 / 150</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Workouts completed</span>
                  <span className="font-semibold">3 / 5</span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-sm shadow-teal-900/5">
              <h3 className="text-lg font-semibold text-slate-900">Heart Rate Zones</h3>
              <p className="mt-2 text-sm text-slate-600">Personalized to your max HR and fitness level</p>
              <div className="mt-4 space-y-3">
                {heartRateZones.map((zone) => (
                  <div key={zone.zone} className="rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-4">
                    <div className="flex items-center gap-3">
                      <div className={`h-3 w-3 rounded-full ${zone.color}`} />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-semibold text-slate-900">{zone.zone}</p>
                          <p className="text-xs text-slate-500">{zone.range}</p>
                        </div>
                        <p className="mt-1 text-xs text-slate-600">{zone.purpose}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </section>

        <section className="mt-10 rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
          <h2 className="text-xl font-semibold text-slate-900">Activity History</h2>
          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-4">
              <div>
                <p className="text-base font-semibold text-slate-900">Zone 2 Cycling</p>
                <p className="text-sm text-slate-600">Thursday, Oct 3 • 35 minutes</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-brand-teal">Avg HR: 128 bpm</p>
                <p className="text-xs text-slate-500">Zone 2 • 94% time in zone</p>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-4">
              <div>
                <p className="text-base font-semibold text-slate-900">Morning Walk</p>
                <p className="text-sm text-slate-600">Tuesday, Oct 1 • 30 minutes</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-brand-teal">Avg HR: 105 bpm</p>
                <p className="text-xs text-slate-500">Zone 1 • Recovery</p>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-4">
              <div>
                <p className="text-base font-semibold text-slate-900">Strength Training</p>
                <p className="text-sm text-slate-600">Monday, Sep 30 • 45 minutes</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-brand-teal">Avg HR: 118 bpm</p>
                <p className="text-xs text-slate-500">Zone 2 • Resistance</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
