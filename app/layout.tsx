import './globals.css'
import type { Metadata } from 'next'
import { AppProvider } from '@/lib/context'
import { Toaster } from 'sonner'

export const metadata: Metadata = {
  title: 'Ember',
  description: 'Comprehensive dating app prototype for discovery, messaging, safety, and premium flows.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          {children}
          <Toaster richColors position="top-center" />
        </AppProvider>
      </body>
    </html>
  )
}
