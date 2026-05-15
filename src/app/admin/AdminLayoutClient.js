'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

export default function AdminLayoutClient({ children, user }) {
  const router = useRouter()

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/admin/login')
    router.refresh()
  }

  return (
    <div className="min-h-screen bg-bg-primary">
      {/* Admin Header */}
      <header className="border-b border-border bg-bg-secondary/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-6">
            <Link href="/admin" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-cyan-500 flex items-center justify-center text-white font-bold text-xs">
                ME
              </div>
              <span className="font-semibold text-text-primary text-sm">Admin</span>
            </Link>
            <nav className="hidden md:flex items-center gap-4">
              <Link href="/admin" className="text-sm text-text-secondary hover:text-accent-light transition-colors">
                Dashboard
              </Link>
              <Link href="/admin/projects/new" className="text-sm text-text-secondary hover:text-accent-light transition-colors">
                New Project
              </Link>
              <Link href="/" className="text-sm text-text-muted hover:text-text-secondary transition-colors">
                ← View Site
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs text-text-muted hidden md:block">{user?.email}</span>
            <button
              onClick={handleLogout}
              className="text-sm text-text-secondary hover:text-red-400 transition-colors cursor-pointer"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {children}
      </main>
    </div>
  )
}
