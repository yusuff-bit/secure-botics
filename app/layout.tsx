import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { BackToTop } from '@/components/back-to-top'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://securebotics.com'),
  title: {
    default: 'Secure Botics — Intelligent Security. Safer Tomorrow.',
    template: '%s | Secure Botics',
  },
  description:
    'Secure Botics develops AI-powered autonomous security robots that protect businesses, industries, and communities with intelligent surveillance and real-time monitoring.',
  keywords: [
    'AI security robots',
    'autonomous patrol robots',
    'security robotics',
    'computer vision surveillance',
    'robotics Nigeria',
    'Secure Botics',
  ],
  generator: 'v0.app',
  openGraph: {
    title: 'Secure Botics — Intelligent Security. Safer Tomorrow.',
    description:
      'AI-powered autonomous security robots for businesses, industries, and communities.',
    type: 'website',
    locale: 'en_US',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#050505',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`bg-background ${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen font-sans antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <BackToTop />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
