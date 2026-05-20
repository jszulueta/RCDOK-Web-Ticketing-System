// app/(admin)/layout.tsx
// Wraps all admin portal routes (/admin, /admin/tickets, /admin/users, etc.)
// Auth + role check is enforced by middleware — layout provides the admin shell

import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { default: 'Admin Portal', template: '%s | ICT Service Hub Admin' },
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
