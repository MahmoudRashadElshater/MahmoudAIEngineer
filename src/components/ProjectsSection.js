'use client'

import { useState } from 'react'
import ProjectCard from './ProjectCard'
import AnimateOnScroll from './AnimateOnScroll'

export default function ProjectsSection({ projects, categories }) {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.category_id === activeCategory)

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="section-container">
        <AnimateOnScroll>
          <div className="text-center mb-12">
            <span className="text-xs font-mono text-accent tracking-widest uppercase mb-4 block">
              Portfolio
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Featured Work
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto">
              Real-world AI and automation projects that deliver measurable results.
            </p>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll delay={100}>
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            <button
              onClick={() => setActiveCategory('all')}
              className={`text-sm px-5 py-2 rounded-full border transition-all duration-300 cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-accent text-white border-accent'
                  : 'bg-transparent text-text-secondary border-border hover:border-accent/50 hover:text-accent-light'
              }`}
            >
              All Projects
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`text-sm px-5 py-2 rounded-full border transition-all duration-300 cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-accent text-white border-accent'
                    : 'bg-transparent text-text-secondary border-border hover:border-accent/50 hover:text-accent-light'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <AnimateOnScroll key={project.id} delay={index * 80}>
              <ProjectCard project={project} />
            </AnimateOnScroll>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <p className="text-text-muted text-lg">No projects in this category yet.</p>
          </div>
        )}
      </div>
    </section>
  )
}
