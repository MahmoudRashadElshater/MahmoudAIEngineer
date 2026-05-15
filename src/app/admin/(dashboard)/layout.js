import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import AdminLayoutClient from '../AdminLayoutClient'

export default async function AdminLayout({ children }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // If not authenticated and not on the login page, redirect
  // We check the user on the server side
  if (!user) {
    redirect('/admin/login')
  }

  return <AdminLayoutClient user={user}>{children}</AdminLayoutClient>
}
