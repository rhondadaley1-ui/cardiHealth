import Link from 'next/link'

export default function DashboardNew() {
  return (
    <div className="min-h-screen bg-[#F5F5F0] text-gray-900">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-[#17B5B5]">Cardivya</h1>
          <button className="text-gray-600 hover:text-gray-900">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 py-8 pb-24">
        {/* Top Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {/* Medications Card */}
          <Link href="/medications" className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
            <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center mb-3">
              <svg className="w-6 h-6 text-[#17B5B5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <h3 className="font-semibold text-lg mb-1 text-gray-900">Medications</h3>
            <p className="text-sm text-gray-600">View schedule</p>
          </Link>

          {/* Integrations Card */}
          <Link href="/settings" className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
            <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center mb-3">
              <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <h3 className="font-semibold text-lg mb-1 text-gray-900">Integrations</h3>
            <p className="text-sm text-gray-600">Connect devices</p>
          </Link>
        </div>

        {/* Daily Tip */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-gray-100">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-pink-50 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-pink-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-gray-900">Daily Tip</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                Regular monitoring of your blood pressure and heart rate helps detect potential issues early. Aim to check your vitals at the same time each day for consistent tracking.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Access */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-900">Quick Access</h2>
          <div className="grid grid-cols-4 gap-4">
            {quickAccessItems.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className="bg-white rounded-2xl p-4 flex flex-col items-center justify-center gap-2 shadow-sm hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className={`w-12 h-12 ${item.bgColor} rounded-xl flex items-center justify-center text-2xl`}>
                  {item.icon}
                </div>
                <span className="text-xs text-center text-gray-700">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4 shadow-lg">
        <div className="flex items-center justify-around max-w-md mx-auto">
          <Link href="/dashboard-new" className="flex flex-col items-center gap-1 text-[#17B5B5]">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
            <span className="text-xs font-medium">Home</span>
          </Link>

          <Link href="/reports" className="flex flex-col items-center gap-1 text-gray-500 hover:text-[#17B5B5]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            <span className="text-xs">Analytics</span>
          </Link>

          <Link href="/settings" className="flex flex-col items-center gap-1 text-gray-500 hover:text-[#17B5B5]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
            <span className="text-xs">Devices</span>
          </Link>

          <Link href="/goals" className="flex flex-col items-center gap-1 text-gray-500 hover:text-[#17B5B5]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
            <span className="text-xs">Goals</span>
          </Link>

          <button className="flex flex-col items-center gap-1 text-gray-500 hover:text-[#17B5B5]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="text-xs">More</span>
          </button>
        </div>
      </nav>
    </div>
  )
}

const quickAccessItems = [
  { icon: '📊', label: 'Log Vitals', href: '/dashboard', bgColor: 'bg-blue-50' },
  { icon: '💊', label: 'Medications', href: '/medications', bgColor: 'bg-pink-50' },
  { icon: '📅', label: 'Appointments', href: '/dashboard', bgColor: 'bg-purple-50' },
  { icon: '🩺', label: 'Symptoms', href: '/dashboard', bgColor: 'bg-indigo-50' },
  { icon: '📄', label: 'Documents', href: '/documents', bgColor: 'bg-gray-50' },
  { icon: '🧪', label: 'Lab Results', href: '/dashboard', bgColor: 'bg-teal-50' },
  { icon: '📚', label: 'Education', href: '/education', bgColor: 'bg-green-50' },
  { icon: '🥗', label: 'Nutrition', href: '/nutrition', bgColor: 'bg-lime-50' },
  { icon: '🏃', label: 'Exercise', href: '/exercise', bgColor: 'bg-orange-50' },
  { icon: '📞', label: 'Telemedicine', href: '/dashboard', bgColor: 'bg-cyan-50' },
  { icon: '👥', label: 'Community', href: '/community', bgColor: 'bg-blue-50' },
  { icon: '❤️', label: 'Caregiver', href: '/dashboard', bgColor: 'bg-red-50' },
  { icon: '👨‍⚕️', label: 'Provider', href: '/dashboard', bgColor: 'bg-yellow-50' },
  { icon: '🤖', label: 'AI Agents', href: '/dashboard', bgColor: 'bg-purple-50' },
  { icon: '⚡', label: 'Automations', href: '/dashboard', bgColor: 'bg-amber-50' },
  { icon: '🚨', label: 'Emergency', href: '/dashboard', bgColor: 'bg-red-50' },
]
