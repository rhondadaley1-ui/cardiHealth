import Link from 'next/link'

const NAV_LINKS = [
  { label: 'Blog', href: '/#blog' },
  { label: 'Risk Calculator', href: '/#risk-calculator' },
  { label: 'Integrations', href: '/#integrations' },
  { label: 'AI Agents', href: '/#ai-agents' },
  { label: 'Dashboard', href: '/dashboard' },
]

export function MainNav() {
  return (
    <nav className="border-b border-teal-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link
          href="/#top"
          className="text-2xl font-semibold text-[#17B5B5] transition-colors hover:text-[#139292]"
        >
          Cardivya
        </Link>
        <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.label} href={link.href} className="hover:text-[#17B5B5]">
              {link.label}
            </Link>
          ))}
          <Link
            href="/#podcast"
            className="flex items-center gap-2 text-slate-500 transition-colors hover:text-[#17B5B5]"
          >
            <span aria-hidden className="text-lg">
              🎙️
            </span>
            <span>
              Podcast
              <span className="ml-1 rounded-full bg-[#FCE8E6] px-2 py-0.5 text-xs font-semibold text-[#E66D64]">
                Coming Soon
              </span>
            </span>
          </Link>
        </div>
        <Link
          href="/#sign-in"
          className="inline-flex items-center rounded-full bg-[#17B5B5] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#139292]"
        >
          Sign In
        </Link>
        <div className="flex w-full flex-wrap items-center gap-3 text-xs font-medium text-slate-600 md:hidden">
          {NAV_LINKS.map((link) => (
            <Link key={link.label} href={link.href} className="rounded-full border border-[#17B5B5]/40 px-3 py-1">
              {link.label}
            </Link>
          ))}
          <Link
            href="/#podcast"
            className="flex items-center gap-2 rounded-full border border-[#F77B72]/40 px-3 py-1 text-[#E66D64]"
          >
            <span aria-hidden>🎙️</span>
            <span>Podcast</span>
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default MainNav
