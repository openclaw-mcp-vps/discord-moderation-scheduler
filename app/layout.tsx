import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Discord Moderation Scheduler — Schedule Mod Actions Across Timezones',
  description: 'Queue role changes, channel locks, and announcements to execute at optimal times for your global Discord community.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e213804f-7b58-48c1-83f7-7b0e31a98a2c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
