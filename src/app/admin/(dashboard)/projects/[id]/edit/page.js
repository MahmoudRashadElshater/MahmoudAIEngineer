import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import ProjectForm from '@/components/ProjectForm'

export default async function EditProjectPage({ params }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: project } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .single()

  if (!project) {
    notFound()
  }

  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .order('name')

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary">Edit Project</h1>
        <p className="text-sm text-text-secondary mt-1">
          Editing: {project.title}
        </p>
      </div>

      <ProjectForm project={project} categories={categories || []} isEditing />
    </div>
  )
}
