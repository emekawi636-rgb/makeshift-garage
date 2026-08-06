import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' })

export const metadata: Metadata = {
  metadataBase: new URL('https://makeshiftgarage.com'),
  title: {
    default: 'Makeshift Garage - Premium Auto Repair & Tire Shop in Indianapolis',
    template: '%s | Makeshift Garage',
  },
  description: 'Premium auto repair and tire shop in Indianapolis, IN. Expert engine diagnostics, brake repair, oil changes, tire services, and more. ASE-certified technicians, honest pricing, and exceptional service.',
  keywords: ['auto repair Indianapolis', 'tire shop Indianapolis', 'engine diagnostics Indianapolis', 'brake repair Indianapolis', 'oil change Indianapolis', 'wheel alignment Indianapolis', 'suspension repair Indianapolis', 'battery replacement Indianapolis', 'transmission repair Indianapolis', 'AC service Indianapolis', 'Makeshift Garage Indianapolis', 'auto body restoration Indianapolis', 'collision repair Indianapolis', 'ASE certified mechanic Indianapolis'],
  authors: [{ name: 'Makeshift Garage' }],
  creator: 'Makeshift Garage',
  publisher: 'Makeshift Garage',
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 } },
  openGraph: { type: 'website', locale: 'en_US', url: 'https://makeshiftgarage.com', siteName: 'Makeshift Garage', title: 'Makeshift Garage - Premium Auto Repair & Tire Shop in Indianapolis', description: 'Premium auto repair and tire shop in Indianapolis, IN. Expert engine diagnostics, brake repair, oil changes, tire services, and more.', images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'Makeshift Garage - Premium Auto Repair & Tire Shop' }] },
  twitter: { card: 'summary_large_image', title: 'Makeshift Garage - Premium Auto Repair and Tire Shop', description: 'Premium auto repair and tire shop in Indianapolis, IN. ASE-certified technicians, honest pricing, and exceptional service.', images: ['/images/og-image.jpg'] },
  icons: { icon: '/images/logo.png', shortcut: '/images/logo.png', apple: '/images/logo.png' },
  manifest: '/manifest.json',
  verification: { google: 'your-google-verification-code' },
  category: 'Automotive',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://www.google.com" />
        <link rel="dns-prefetch" href="https://maps.googleapis.com" />
        <meta name="theme-color" content="#1E232A" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`${inter.variable} antialiased bg-slate-900 text-slate-100`}>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-orange-500 focus:px-4 focus:py-2 focus:text-white">Skip to main content</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  )
}