import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { QueryProvider } from '@/components/providers/QueryProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'מערכת ניהול הוצאות',
  description: 'מערכת מקיפה לניהול ואישור מסמכי הוצאות',
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="he" dir="rtl" className="rtl">
      <body className={inter.className}>
        <QueryProvider>
          <div className="min-h-screen bg-background">
            <header className="border-b bg-white shadow-sm">
              <div className="container mx-auto px-4 py-4">
                <h1 className="text-2xl font-bold text-primary">
                  מערכת ניהול הוצאות
                </h1>
              </div>
            </header>
            <main className="container mx-auto px-4 py-6">
              {children}
            </main>
          </div>
        </QueryProvider>
      </body>
    </html>
  )
} 