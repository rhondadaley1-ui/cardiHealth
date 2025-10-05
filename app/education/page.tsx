import MainNav from '../components/MainNav'

const learningPaths = [
  {
    title: 'Understanding Your Heart',
    icon: '❤️',
    progress: 75,
    lessons: 12,
    duration: '2 hours',
    topics: ['Heart anatomy', 'How blood flows', 'Common conditions', 'Warning signs'],
  },
  {
    title: 'Managing Cholesterol',
    icon: '🧪',
    progress: 100,
    lessons: 8,
    duration: '1.5 hours',
    topics: ['LDL vs HDL', 'Diet impact', 'Medication guide', 'Lifestyle changes'],
  },
  {
    title: 'Blood Pressure Basics',
    icon: '📊',
    progress: 40,
    lessons: 10,
    duration: '1.5 hours',
    topics: ['What numbers mean', 'Home monitoring', 'Sodium reduction', 'Stress management'],
  },
  {
    title: 'Heart-Healthy Nutrition',
    icon: '🥗',
    progress: 0,
    lessons: 15,
    duration: '3 hours',
    topics: ['Mediterranean diet', 'Reading labels', 'Meal planning', 'Dining out tips'],
  },
]

const articles = [
  {
    title: '10 Foods That Lower Cholesterol Naturally',
    category: 'Nutrition',
    readTime: '5 min',
    date: 'Oct 1, 2025',
  },
  {
    title: 'Understanding Your Lipid Panel Results',
    category: 'Lab Tests',
    readTime: '7 min',
    date: 'Sep 28, 2025',
  },
  {
    title: 'How to Take Your Blood Pressure at Home',
    category: 'Monitoring',
    readTime: '4 min',
    date: 'Sep 25, 2025',
  },
  {
    title: 'Exercise Guidelines for Heart Health',
    category: 'Fitness',
    readTime: '6 min',
    date: 'Sep 20, 2025',
  },
]

const videos = [
  {
    title: 'What Happens During a Cardiac Stress Test',
    duration: '8:32',
    thumbnail: '🎥',
  },
  {
    title: 'Medication Management: Tips for Adherence',
    duration: '6:15',
    thumbnail: '🎥',
  },
  {
    title: 'Mindfulness for Heart Health',
    duration: '12:45',
    thumbnail: '🎥',
  },
]

export default function EducationPage() {
  return (
    <main id="main-content" className="min-h-screen bg-brand-cream text-slate-800">
      <MainNav />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <header className="rounded-3xl bg-white/80 p-8 shadow-sm shadow-teal-900/5 backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-coral">Education Center</p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900 md:text-4xl">Learn About Your Heart Health</h1>
          <p className="mt-4 max-w-2xl text-base text-slate-600">
            Personalized courses, articles, and videos tailored to your cardiovascular conditions and goals.
          </p>
        </header>

        <section className="mt-10">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-slate-900">Your Learning Paths</h2>
            <button className="inline-flex items-center gap-2 text-sm font-semibold text-brand-teal transition hover:text-brand-teal-dark">
              View All
              <span aria-hidden>→</span>
            </button>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {learningPaths.map((path) => (
              <div
                key={path.title}
                className="rounded-3xl border border-brand-seafoam/70 bg-white p-6 shadow-sm shadow-teal-900/5 transition hover:-translate-y-1 hover:border-brand-teal hover:shadow-brand-lg"
              >
                <div className="flex items-start justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-foam text-2xl" aria-hidden>
                    {path.icon}
                  </span>
                  <span className="rounded-full bg-brand-seafoam px-3 py-1 text-xs font-semibold text-brand-teal-dark">
                    {path.progress}% complete
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{path.title}</h3>
                <div className="mt-2 flex items-center gap-4 text-xs text-slate-500">
                  <span>{path.lessons} lessons</span>
                  <span>•</span>
                  <span>{path.duration}</span>
                </div>
                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-brand-seafoam">
                  <div
                    className="h-full rounded-full bg-brand-teal transition-all"
                    style={{ width: `${path.progress}%` }}
                  />
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {path.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full border border-brand-seafoam bg-brand-foam px-3 py-1 text-xs font-medium text-slate-600"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
                <button className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-brand-teal px-6 py-3 text-sm font-semibold text-white shadow-brand-lg transition hover:-translate-y-0.5 hover:bg-brand-teal-dark">
                  {path.progress > 0 ? 'Continue Learning' : 'Start Path'}
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 grid gap-6 lg:grid-cols-[2fr,1fr]">
          <div className="rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-900">Recent Articles</h2>
              <button className="inline-flex items-center gap-2 text-sm font-semibold text-brand-teal transition hover:text-brand-teal-dark">
                View All
                <span aria-hidden>→</span>
              </button>
            </div>
            <div className="mt-6 space-y-4">
              {articles.map((article) => (
                <div
                  key={article.title}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-5 md:flex-row md:items-center"
                >
                  <div>
                    <span className="inline-block rounded-full bg-brand-teal/10 px-3 py-1 text-xs font-semibold text-brand-teal">
                      {article.category}
                    </span>
                    <h3 className="mt-2 text-base font-semibold text-slate-900">{article.title}</h3>
                    <div className="mt-2 flex items-center gap-3 text-xs text-slate-500">
                      <span>{article.readTime} read</span>
                      <span>•</span>
                      <span>{article.date}</span>
                    </div>
                  </div>
                  <button className="inline-flex items-center gap-2 text-sm font-semibold text-brand-teal transition hover:text-brand-teal-dark">
                    Read
                    <span aria-hidden>↗</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
              <h2 className="text-xl font-semibold text-slate-900">Video Library</h2>
              <div className="mt-6 space-y-4">
                {videos.map((video) => (
                  <div
                    key={video.title}
                    className="rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-4 transition hover:border-brand-teal"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-teal text-xl text-white">
                        {video.thumbnail}
                      </span>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-slate-900">{video.title}</p>
                        <p className="mt-1 text-xs text-slate-500">{video.duration}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-6 inline-flex w-full items-center justify-center rounded-full border border-brand-teal px-5 py-2 text-sm font-semibold text-brand-teal transition hover:bg-brand-seafoam">
                Browse All Videos
              </button>
            </div>

            <div className="rounded-3xl bg-brand-teal p-6 text-white shadow-brand-lg">
              <h3 className="text-lg font-semibold">Take a Quiz</h3>
              <p className="mt-2 text-sm text-teal-50">
                Test your knowledge and earn achievement badges.
              </p>
              <button className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-white px-5 py-2 text-sm font-semibold text-brand-teal shadow-sm transition hover:bg-brand-seafoam">
                Start Quiz
              </button>
            </div>
          </aside>
        </section>

        <section className="mt-10 rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
          <h2 className="text-xl font-semibold text-slate-900">Recommended for You</h2>
          <p className="mt-2 text-sm text-slate-600">
            Based on your recent lab results and health goals, we suggest these resources.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-5">
              <span className="inline-block rounded-full bg-brand-coral/10 px-3 py-1 text-xs font-semibold text-brand-coral-deep">
                Recommended
              </span>
              <h3 className="mt-3 text-base font-semibold text-slate-900">Lowering LDL: A Complete Guide</h3>
              <p className="mt-2 text-sm text-slate-600">Your recent labs show improvement. Learn how to maintain progress.</p>
              <button className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-teal transition hover:text-brand-teal-dark">
                Start Reading
                <span aria-hidden>→</span>
              </button>
            </div>
            <div className="rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-5">
              <span className="inline-block rounded-full bg-brand-coral/10 px-3 py-1 text-xs font-semibold text-brand-coral-deep">
                Recommended
              </span>
              <h3 className="mt-3 text-base font-semibold text-slate-900">Mediterranean Diet Meal Prep</h3>
              <p className="mt-2 text-sm text-slate-600">Practical tips for heart-healthy eating on a busy schedule.</p>
              <button className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-teal transition hover:text-brand-teal-dark">
                Start Reading
                <span aria-hidden>→</span>
              </button>
            </div>
            <div className="rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-5">
              <span className="inline-block rounded-full bg-brand-coral/10 px-3 py-1 text-xs font-semibold text-brand-coral-deep">
                Recommended
              </span>
              <h3 className="mt-3 text-base font-semibold text-slate-900">Zone 2 Cardio for Beginners</h3>
              <p className="mt-2 text-sm text-slate-600">Build cardiovascular fitness safely and effectively.</p>
              <button className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-teal transition hover:text-brand-teal-dark">
                Watch Video
                <span aria-hidden>→</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
