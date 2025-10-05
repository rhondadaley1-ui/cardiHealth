import Link from 'next/link'

import { MicrophoneIcon } from './icons'

const NAV_LINKS = [
  { label: 'Blog', href: '/blog' },
  { label: 'Risk Calculator', href: '/risk-calculator' },
  { label: 'Integrations', href: '/#integrations' },
  { label: 'AI Agents', href: '/#ai-agents' },
]

export function MainNav() {
  return (
    <nav className="border-b border-brand-seafoam bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link
          href="/#top"
          className="text-2xl font-semibold text-brand-teal transition-colors hover:text-brand-teal-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal/30"
        >
          Cardivya
        </Link>
        <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="hover:text-brand-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal/40"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#podcast"
            className="flex items-center gap-2 text-slate-500 transition-colors hover:text-brand-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal/40"
          >
            <MicrophoneIcon className="h-4 w-4" />
            <span>
              Podcast
              <span className="ml-1 rounded-full bg-brand-blush px-2 py-0.5 text-xs font-semibold text-brand-coral-deep">
                Coming Soon
              </span>
            </span>
          </Link>
        </div>
        <Link
          href="/#sign-in"
          className="inline-flex items-center rounded-full bg-brand-teal px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-teal-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal/40"
        >
          Sign In
        </Link>
        <div className="flex w-full flex-wrap items-center gap-3 text-xs font-medium text-slate-600 md:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="rounded-full border border-brand-teal/40 px-3 py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal/40"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#podcast"
            className="flex items-center gap-2 rounded-full border border-brand-coral/40 px-3 py-1 text-brand-coral-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-coral/40"
          >
            <MicrophoneIcon className="h-4 w-4" />
            <span>Podcast</span>
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default MainNav
