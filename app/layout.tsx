import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'MetricPilot — Analytics for Modern SaaS Teams',
    template: '%s | MetricPilot',
  },
  description:
    'MetricPilot gives your team real-time analytics, revenue dashboards, and growth insights — all in one beautifully designed platform.',
  keywords: ['analytics', 'SaaS', 'dashboard', 'metrics', 'revenue', 'growth'],
  authors: [{ name: 'MetricPilot' }],
  creator: 'MetricPilot',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'MetricPilot',
    title: 'MetricPilot — Analytics for Modern SaaS Teams',
    description:
      'Real-time analytics, revenue dashboards, and growth insights for SaaS teams.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MetricPilot — Analytics for Modern SaaS Teams',
    description: 'Real-time analytics dashboards for growing SaaS companies.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
