import type { Metadata } from 'next'
import './globals.css'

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
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
