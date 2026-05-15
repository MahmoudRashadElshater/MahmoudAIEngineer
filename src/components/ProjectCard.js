import Link from 'next/link'

export default function ProjectCard({ project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="glass-card overflow-hidden group block h-full"
      id={`project-card-${project.slug}`}
    >
      {/* Cover Image */}
      <div className="relative h-48 bg-bg-tertiary overflow-hidden">
        {project.cover_image_url ? (
          <img
            src={project.cover_image_url}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-accent/10 to-cyan-600/10">
            <svg className="w-12 h-12 text-accent/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
            </svg>
          </div>
        )}
        {/* Category Badge */}
        {project.categories && (
          <div className="absolute top-3 left-3">
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-bg-primary/80 backdrop-blur-sm text-accent-light border border-accent/20">
              {project.categories.name}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-accent-light transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-text-secondary line-clamp-2 leading-relaxed">
          {project.short_description}
        </p>

        {/* Tools Preview */}
        {project.tools && (
          <div className="flex flex-wrap gap-1.5 mt-4">
            {project.tools
              .split(',')
              .slice(0, 3)
              .map((tool) => (
                <span
                  key={tool.trim()}
                  className="text-xs px-2 py-0.5 rounded bg-bg-tertiary text-text-muted"
                >
                  {tool.trim()}
                </span>
              ))}
            {project.tools.split(',').length > 3 && (
              <span className="text-xs px-2 py-0.5 rounded bg-bg-tertiary text-text-muted">
                +{project.tools.split(',').length - 3}
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  )
}
