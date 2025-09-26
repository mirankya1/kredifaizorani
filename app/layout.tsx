import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Faiz & Kredi Hesaplayıcı',
  description: 'Aylık taksit, toplam maliyet ve APR hesaplayın — BSMV/KKDF destekli.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  )
}
