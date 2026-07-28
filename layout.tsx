import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { CartProvider } from '@/components/cart-provider'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { WhatsAppButton } from '@/components/whatsapp-button'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'KYRO Kirana Store · Fresh Groceries at the Best Prices',
    template: '%s · KYRO Kirana Store',
  },
  description:
    'KYRO Kirana Store by Arjun Rao Sahab — shop rice, atta, oil, tea, dairy, snacks and personal care essentials online at the best prices with fast home delivery.',
  keywords: [
    'kirana store',
    'online grocery',
    'KYRO Kirana Store',
    'grocery delivery',
    'daily essentials',
  ],
  generator: 'v0.app',
  openGraph: {
    title: 'KYRO Kirana Store · Fresh Groceries at the Best Prices',
    description:
      'Shop daily groceries and household essentials online with fast home delivery from KYRO Kirana Store.',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#111111',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`bg-background ${inter.variable} ${playfair.variable}`}
    >
      <body className="min-h-dvh font-sans antialiased">
        <CartProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <WhatsAppButton />
        </CartProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
