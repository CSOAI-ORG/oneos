import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { TerraNovaProviders } from '@/components/providers/OneOSProviders'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Terranova-ONEOS — Sovereign Digital Territory',
  description: 'Your land. Your AI. Your rules. The sovereign digital frontier.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-[#080808] text-white antialiased`}>
        <TerraNovaProviders>
          {children}
        </TerraNovaProviders>
      </body>
    </html>
  )
}