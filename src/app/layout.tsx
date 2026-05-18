import './globals.css'
import { Providers } from './providers.tsx'

export const metadata = {
  title: 'Notification Management',
  description: 'A responsive notification dashboard with priority filters and detail views',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
