import Link from 'next/link'
import AnimateOnScroll from './AnimateOnScroll'

export default function FeaturedProjects({ projects }) {
  if (!projects || projects.length === 0) return null

  return (
    <section className="py-24 md:py-32 bg-bg-secondary/30">
      <div className="section-container">
        <AnimateOnScroll>
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-accent tracking-widest uppercase mb-4 block">
              Highlighted
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary">
              Featured Projects
            </h2>
          </div>
        </AnimateOnScroll>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <AnimateOnScroll key={project.id} delay={index * 150}>
              <Link
                href={`/projects/${project.slug}`}
                className="glass-card overflow-hidden grid md:grid-cols-2 gap-0 group block"
              >
                <div className="relative h-64 md:h-auto bg-bg-tertiary overflow-hidden">
                  {project.cover_image_url ? (
                    <img
                      src={project.cover_image_url}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-accent/10 to-cyan-600/10">
                      <svg className="w-16 h-16 text-accent/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
                      </svg>
                    </div>
                  )}
                </div>
                <div className="p-8 md:p-10 flex flex-col justify-center">
                  {project.categories && (
                    <span className="text-xs font-mono text-accent mb-3">
                      {project.categories.name}
                    </span>
                  )}
                  <h3 className="text-2xl font-bold text-text-primary mb-3 group-hover:text-accent-light transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed mb-6">
                    {project.short_description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-accent-light text-sm font-medium">
                    View Project
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                    </svg>
                  </span>
                </div>
              </Link>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
