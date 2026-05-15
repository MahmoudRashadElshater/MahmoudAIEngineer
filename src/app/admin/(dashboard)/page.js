import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import DeleteProjectButton from './DeleteProjectButton'

export default async function AdminDashboard() {
  const supabase = await createClient()

  const { data: projects } = await supabase
    .from('projects')
    .select('*, categories(name)')
    .order('created_at', { ascending: false })

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Projects</h1>
          <p className="text-sm text-text-secondary mt-1">
            Manage your portfolio projects
          </p>
        </div>
        <Link href="/admin/projects/new" className="btn-primary">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          New Project
        </Link>
      </div>

      {/* Projects Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-xs font-medium text-text-muted uppercase tracking-wider px-6 py-4">
                  Title
                </th>
                <th className="text-left text-xs font-medium text-text-muted uppercase tracking-wider px-6 py-4 hidden md:table-cell">
                  Category
                </th>
                <th className="text-left text-xs font-medium text-text-muted uppercase tracking-wider px-6 py-4 hidden md:table-cell">
                  Featured
                </th>
                <th className="text-right text-xs font-medium text-text-muted uppercase tracking-wider px-6 py-4">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {projects && projects.length > 0 ? (
                projects.map((project) => (
                  <tr key={project.id} className="border-b border-border/50 hover:bg-bg-tertiary/30 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-medium text-text-primary">{project.title}</p>
                        <p className="text-xs text-text-muted mt-0.5">{project.slug}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 hidden md:table-cell">
                      <span className="text-xs font-mono text-accent-light px-2 py-1 rounded bg-accent/5 border border-accent/10">
                        {project.categories?.name || '—'}
                      </span>
                    </td>
                    <td className="px-6 py-4 hidden md:table-cell">
                      {project.featured ? (
                        <span className="text-xs text-green-400">★ Featured</span>
                      ) : (
                        <span className="text-xs text-text-muted">—</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/projects/${project.id}/edit`}
                          className="text-xs px-3 py-1.5 rounded-lg border border-border text-text-secondary hover:text-accent-light hover:border-accent/50 transition-colors"
                        >
                          Edit
                        </Link>
                        <DeleteProjectButton projectId={project.id} projectTitle={project.title} />
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-6 py-16 text-center">
                    <p className="text-text-muted">No projects yet.</p>
                    <Link href="/admin/projects/new" className="text-accent-light text-sm mt-2 inline-block hover:underline">
                      Create your first project →
                    </Link>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
