import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Professional Portfolio',
  description: 'Professional portfolio showcasing experience, skills, and achievements',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50">
        {/* Simple navigation header */}
        <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-bold text-gray-900">
                Professional Portfolio
              </h1>
              <div className="hidden md:flex space-x-8">
                <a href="#main-content" className="text-gray-600 hover:text-gray-900 transition-colors">
                  About
                </a>
                <a href="#experience" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Experience
                </a>
                <a href="#skills" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Skills
                </a>
                <a href="#education" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Education
                </a>
                <a href="#contact" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Contact
                </a>
              </div>
            </div>
          </div>
        </nav>
        
        {children}
      </body>
    </html>
  )
}