import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { Footer } from './footer'
import { ThemeProvider } from 'next-themes'
import { AmbientBackground } from '@/components/ambient-background'
import { Dock } from '@/components/dock'
import { ScrollProgress } from '@/components/ui/scroll-progress'
import { WEBSITE_URL } from '@/lib/constants'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(WEBSITE_URL),
  alternates: {
    canonical: '/',
  },
  title: {
    default: 'Kavish Soningra — Co-Founder & CTO, AltOps',
    template: '%s | Kavish Soningra',
  },
  description:
    'Kavish Soningra is a technical founder and engineer building AI agents and systems. Co-Founder & CTO at AltOps, previously Pathi Health and CBRE.',
  openGraph: {
    title: 'Kavish Soningra — Co-Founder & CTO, AltOps',
    description:
      'Technical founder and engineer building AI agents and systems. Co-Founder & CTO at AltOps, previously Pathi Health and CBRE.',
    url: WEBSITE_URL,
    siteName: 'Kavish Soningra',
    type: 'website',
  },
}

const geist = Geist({
  variable: '--font-geist',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geist.variable} ${geistMono.variable} bg-white tracking-tight antialiased dark:bg-zinc-950`}
      >
        <ThemeProvider
          enableSystem={true}
          attribute="class"
          storageKey="theme"
          defaultTheme="system"
        >
          <ScrollProgress className="fixed z-50 bg-gradient-to-r from-accent-500 via-sky-400 to-emerald-400" />
          <AmbientBackground />
          <div className="flex min-h-screen w-full flex-col font-[family-name:var(--font-geist)]">
            <div className="relative mx-auto w-full max-w-screen-sm flex-1 px-4 pt-20 pb-24">
              {children}
              <Footer />
            </div>
          </div>
          <Dock />
        </ThemeProvider>
      </body>
    </html>
  )
}
