import type { Metadata } from 'next'
import { Bricolage_Grotesque, Inter, Poppins, Figtree, Manrope } from 'next/font/google'
import './globals.css'

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-bricolage-grotesque',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})

const figtree = Figtree({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-figtree',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--font-manrope',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'MuteTaxes - UAE Tax Compliance & VAT Services',
  description: "UAE's Premier Tax Compliance Service - Expert VAT, Corporate Tax filing, and strategic tax planning for businesses",
  keywords: ['UAE Tax', 'VAT Services', 'Corporate Tax', 'FTA', 'Tax Compliance', 'Dubai Tax'],
  authors: [{ name: 'MuteTaxes' }],
  openGraph: {
    title: 'MuteTaxes - UAE Tax Compliance & VAT Services',
    description: "UAE's Premier Tax Compliance Service - Expert VAT, Corporate Tax filing, and strategic tax planning for businesses",
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${bricolageGrotesque.variable} ${inter.variable} ${poppins.variable} ${figtree.variable} ${manrope.variable} antialiased bg-black`}
      >
        {children}
      </body>
    </html>
  )
}
