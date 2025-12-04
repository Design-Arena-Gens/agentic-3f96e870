import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Web Development Journey | Futuristic Presentation',
  description: 'An immersive presentation showcasing modern web development',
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
