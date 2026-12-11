import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { profile } from '@/lib/portfolio'

const inter = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  alternates: { canonical: '/' },
  title: { default: `${profile.name}, ${profile.role}`, template: `%s, ${profile.name}` },
  description: profile.description,
  openGraph: {
    title: `${profile.name}, ${profile.role}`,
    description: profile.description,
    type: 'website', locale: 'en_US', url: profile.siteUrl,
  },
  twitter: { card: 'summary_large_image' },
}
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#ECECEA' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body><a href="#main-content" className="skip-link">Skip to content</a>{children}</body>
    </html>
  )
}
