import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Cardivya - AI-Powered Cardiovascular Health Platform',
  description: 'Transform your cardiovascular health with AI-powered monitoring, personalized guidance, and evidence-based interventions.',
  keywords: ['cardiovascular health', 'AI health monitoring', 'heart health', 'telemedicine', 'wearable integration'],
  authors: [{ name: 'DHStx Healthcare' }],
  openGraph: {
    title: 'Cardivya - AI-Powered Cardiovascular Health Platform',
    description: 'Transform your cardiovascular health with AI-powered monitoring and personalized guidance.',
    url: 'https://cardivya.com',
    siteName: 'Cardivya',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Cardivya Platform',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cardivya - AI-Powered Cardiovascular Health Platform',
    description: 'Transform your cardiovascular health with AI-powered monitoring and personalized guidance.',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="bg-brand-cream">
      <body className={`${inter.className} bg-brand-cream text-slate-800 antialiased`}>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  )
}
