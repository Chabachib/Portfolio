import type { Metadata, Viewport } from 'next'
import { Josefin_Sans, Poppins } from 'next/font/google'
import './globals.css'
import { profile } from '@/lib/portfolio'

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-body', display: 'swap' })
// Display face for the name, wordmark and navigation.
const josefin = Josefin_Sans({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-display-face', display: 'swap' })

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
    <html lang="en" className={`${poppins.variable} ${josefin.variable}`}>
      <body><a href="#main-content" className="skip-link">Skip to content</a>{children}</body>
    </html>
  )
}
