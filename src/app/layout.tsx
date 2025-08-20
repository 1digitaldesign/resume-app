import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Federal Employee Age Visualization',
  description: 'Interactive visualization of federal employee age demographics',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}