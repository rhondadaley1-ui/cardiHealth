import MainNav from '../components/MainNav'

const groups = [
  {
    name: 'Heart Health Warriors',
    members: 1243,
    posts: 3567,
    description: 'Support group for cardiovascular disease management',
    icon: '❤️',
  },
  {
    name: 'Mediterranean Diet Success',
    members: 892,
    posts: 2134,
    description: 'Share recipes, tips, and wins',
    icon: '🥗',
  },
  {
    name: 'Exercise Accountability',
    members: 654,
    posts: 1876,
    description: 'Stay motivated with daily check-ins',
    icon: '💪',
  },
  {
    name: 'Caregivers Corner',
    members: 421,
    posts: 987,
    description: 'Support for family members and caregivers',
    icon: '🤝',
  },
]

const recentPosts = [
  {
    author: 'Sarah M.',
    avatar: 'SM',
    group: 'Heart Health Warriors',
    title: 'Just got my 3-month lab results back!',
    preview: 'LDL dropped from 145 to 98! My cardiologist is thrilled. Here\'s what worked for me...',
    replies: 23,
    likes: 67,
    time: '2 hours ago',
  },
  {
    author: 'James T.',
    avatar: 'JT',
    group: 'Exercise Accountability',
    title: 'Week 4 of Zone 2 training complete',
    preview: 'Feeling stronger every day. My resting HR has dropped 5 bpm since starting...',
    replies: 15,
    likes: 42,
    time: '5 hours ago',
  },
  {
    author: 'Maria G.',
    avatar: 'MG',
    group: 'Mediterranean Diet Success',
    title: 'Easy meal prep for busy weeks',
    preview: 'I batch cook on Sundays and it\'s been a game changer. Here are my go-to recipes...',
    replies: 31,
    likes: 89,
    time: '1 day ago',
  },
]

const upcomingEvents = [
  {
    title: 'Heart Health Q&A with Dr. Patel',
    date: 'Oct 10, 2025',
    time: '6:00 PM EST',
    attendees: 156,
  },
  {
    title: 'Mediterranean Cooking Class',
    date: 'Oct 15, 2025',
    time: '7:00 PM EST',
    attendees: 89,
  },
  {
    title: 'Mindfulness for Heart Health',
    date: 'Oct 20, 2025',
    time: '5:30 PM EST',
    attendees: 67,
  },
]

export default function CommunityPage() {
  return (
    <main id="main-content" className="min-h-screen bg-brand-cream text-slate-800">
      <MainNav />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <header className="flex flex-col gap-6 rounded-3xl bg-white/80 p-8 shadow-sm shadow-teal-900/5 backdrop-blur md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-coral">Community</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900 md:text-4xl">Connect & Support</h1>
            <p className="mt-4 max-w-2xl text-base text-slate-600">
              Join peer support groups, share your journey, and learn from others managing cardiovascular health.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button className="inline-flex items-center justify-center rounded-full bg-brand-teal px-6 py-3 text-sm font-semibold text-white shadow-brand-lg transition-transform hover:-translate-y-0.5 hover:bg-brand-teal-dark">
              Create Post
            </button>
            <button className="inline-flex items-center justify-center rounded-full border border-brand-coral-deep px-6 py-3 text-sm font-semibold text-brand-coral-deep transition-colors hover:bg-brand-blush">
              Browse Groups
            </button>
          </div>
        </header>

        <section className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((group) => (
            <div
              key={group.name}
              className="rounded-2xl border border-brand-seafoam/70 bg-white p-6 shadow-sm shadow-teal-900/5 transition hover:-translate-y-1 hover:border-brand-teal hover:shadow-brand-lg"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-foam text-2xl" aria-hidden>
                {group.icon}
              </span>
              <h2 className="mt-4 text-base font-semibold text-slate-900">{group.name}</h2>
              <p className="mt-2 text-sm text-slate-600">{group.description}</p>
              <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
                <span>{group.members} members</span>
                <span>•</span>
                <span>{group.posts} posts</span>
              </div>
              <button className="mt-4 inline-flex w-full items-center justify-center rounded-full border border-brand-teal px-4 py-2 text-sm font-semibold text-brand-teal transition hover:bg-brand-seafoam">
                Join Group
              </button>
            </div>
          ))}
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-[2fr,1fr]">
          <div className="rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-900">Recent Posts</h2>
              <button className="inline-flex items-center gap-2 text-sm font-semibold text-brand-teal transition hover:text-brand-teal-dark">
                View All
                <span aria-hidden>→</span>
              </button>
            </div>
            <div className="mt-6 space-y-4">
              {recentPosts.map((post) => (
                <div key={post.title} className="rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-5">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-brand-teal text-sm font-semibold text-white">
                      {post.avatar}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{post.author}</p>
                          <p className="text-xs text-slate-500">
                            {post.group} • {post.time}
                          </p>
                        </div>
                      </div>
                      <h3 className="mt-3 text-base font-semibold text-slate-900">{post.title}</h3>
                      <p className="mt-2 text-sm text-slate-600">{post.preview}</p>
                      <div className="mt-4 flex items-center gap-6 text-xs text-slate-500">
                        <button className="flex items-center gap-2 transition hover:text-brand-teal">
                          <span>💬</span>
                          <span>{post.replies} replies</span>
                        </button>
                        <button className="flex items-center gap-2 transition hover:text-brand-coral">
                          <span>❤️</span>
                          <span>{post.likes} likes</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-3xl bg-brand-teal p-6 text-white shadow-brand-lg">
              <h2 className="text-lg font-semibold">Community Guidelines</h2>
              <ul className="mt-4 space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>Be respectful and supportive</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>Share your experiences, not medical advice</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>Protect your privacy</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>Report inappropriate content</span>
                </li>
              </ul>
              <button className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-white px-5 py-2 text-sm font-semibold text-brand-teal shadow-sm transition hover:bg-brand-seafoam">
                Read Full Guidelines
              </button>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-sm shadow-teal-900/5">
              <h3 className="text-lg font-semibold text-slate-900">Upcoming Events</h3>
              <div className="mt-4 space-y-4">
                {upcomingEvents.map((event) => (
                  <div key={event.title} className="rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-4">
                    <p className="text-sm font-semibold text-slate-900">{event.title}</p>
                    <p className="mt-2 text-xs text-slate-600">
                      {event.date} at {event.time}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">{event.attendees} attending</p>
                    <button className="mt-3 inline-flex w-full items-center justify-center rounded-full border border-brand-teal px-4 py-2 text-xs font-semibold text-brand-teal transition hover:bg-brand-seafoam">
                      RSVP
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </section>

        <section className="mt-10 rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
          <h2 className="text-xl font-semibold text-slate-900">Success Stories</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-5">
              <p className="text-sm italic text-slate-600">
                "The community helped me stay accountable. I've lost 25 pounds and my BP is finally under control."
              </p>
              <p className="mt-4 text-xs font-semibold text-brand-teal">— Michael R., 6 months on Cardivya</p>
            </div>
            <div className="rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-5">
              <p className="text-sm italic text-slate-600">
                "Finding others who understand what I'm going through made all the difference. I'm not alone anymore."
              </p>
              <p className="mt-4 text-xs font-semibold text-brand-teal">— Linda K., 1 year on Cardivya</p>
            </div>
            <div className="rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-5">
              <p className="text-sm italic text-slate-600">
                "The cooking class events taught me how to make heart-healthy food that actually tastes good!"
              </p>
              <p className="mt-4 text-xs font-semibold text-brand-teal">— David P., 8 months on Cardivya</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
