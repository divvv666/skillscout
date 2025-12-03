import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SkillScout - Find Your Perfect Job Match',
  description: 'Match your skills and preferences with the perfect job opportunities',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

