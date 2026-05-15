'use client'

import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function DeleteProjectButton({ projectId, projectTitle }) {
  const router = useRouter()

  const handleDelete = async () => {
    if (!confirm(`Are you sure you want to delete "${projectTitle}"?`)) return

    const supabase = createClient()
    const { error } = await supabase.from('projects').delete().eq('id', projectId)

    if (error) {
      alert('Error deleting project: ' + error.message)
      return
    }

    router.refresh()
  }

  return (
    <button
      onClick={handleDelete}
      className="text-xs px-3 py-1.5 rounded-lg border border-red-500/20 text-red-400 hover:bg-red-500/10 hover:border-red-500/40 transition-colors cursor-pointer"
    >
      Delete
    </button>
  )
}
