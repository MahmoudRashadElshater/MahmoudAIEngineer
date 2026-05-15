import { createClient } from '@/lib/supabase/server'
import ProjectForm from '@/components/ProjectForm'

export default async function NewProjectPage() {
  const supabase = await createClient()
  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .order('name')

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary">Create New Project</h1>
        <p className="text-sm text-text-secondary mt-1">
          Add a new project to your portfolio
        </p>
      </div>

      <ProjectForm categories={categories || []} />
    </div>
  )
}
