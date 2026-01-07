import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MuteTaxes UAE - Smart Tax Automation for Businesses',
  description: 'Streamline your tax compliance with automated solutions for UAE businesses',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&family=Inter:wght@100..900&family=Poppins:wght@100;200;300;400;500;600;700;800;900&family=Figtree:wght@300..900&family=Manrope:wght@200..800&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
