// app/(user)/layout.tsx
// Wraps all user portal routes (/dashboard, /tickets, /notifications, /profile)
// Auth is enforced by middleware — this layout just provides the shell

import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { default: 'My Portal', template: '%s | ICT Service Hub' },
}

export default function UserLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
