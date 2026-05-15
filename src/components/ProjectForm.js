'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function ProjectForm({ project, categories, isEditing = false }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    title: project?.title || '',
    slug: project?.slug || '',
    category_id: project?.category_id || '',
    short_description: project?.short_description || '',
    problem: project?.problem || '',
    solution: project?.solution || '',
    tools: project?.tools || '',
    result: project?.result || '',
    github_url: project?.github_url || '',
    video_url: project?.video_url || '',
    cover_image_url: project?.cover_image_url || '',
    featured: project?.featured || false,
  })

  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
  }

  const handleTitleChange = (e) => {
    const title = e.target.value
    setForm((prev) => ({
      ...prev,
      title,
      slug: isEditing ? prev.slug : generateSlug(title),
    }))
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    // Normalize payload: convert empty strings to null for UUID and optional URL fields
    const payload = {
      ...form,
      category_id: form.category_id || null,
      github_url: form.github_url || null,
      video_url: form.video_url || null,
      cover_image_url: form.cover_image_url || null,
      short_description: form.short_description || null,
      problem: form.problem || null,
      solution: form.solution || null,
      tools: form.tools || null,
      result: form.result || null,
    }

    const supabase = createClient()

    if (isEditing) {
      const { error: updateError } = await supabase
        .from('projects')
        .update(payload)
        .eq('id', project.id)

      if (updateError) {
        setError(updateError.message)
        setLoading(false)
        return
      }
    } else {
      const { error: insertError } = await supabase
        .from('projects')
        .insert([payload])

      if (insertError) {
        setError(insertError.message)
        setLoading(false)
        return
      }
    }

    router.push('/admin')
    router.refresh()
  }

  const inputClass =
    'w-full px-4 py-3 rounded-xl bg-bg-tertiary border border-border text-text-primary placeholder-text-muted focus:outline-none focus:border-accent transition-colors text-sm'
  const labelClass = 'block text-sm text-text-secondary mb-2'

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
      {/* Title & Slug */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="title" className={labelClass}>Title *</label>
          <input
            id="title"
            name="title"
            value={form.title}
            onChange={handleTitleChange}
            className={inputClass}
            placeholder="Project title"
            required
          />
        </div>
        <div>
          <label htmlFor="slug" className={labelClass}>Slug</label>
          <input
            id="slug"
            name="slug"
            value={form.slug}
            onChange={handleChange}
            className={inputClass}
            placeholder="project-slug"
          />
        </div>
      </div>

      {/* Category & Featured */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="category_id" className={labelClass}>Category</label>
          <select
            id="category_id"
            name="category_id"
            value={form.category_id}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-end pb-1">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="featured"
              checked={form.featured}
              onChange={handleChange}
              className="w-5 h-5 rounded border-border bg-bg-tertiary accent-accent"
            />
            <span className="text-sm text-text-secondary">Featured Project</span>
          </label>
        </div>
      </div>

      {/* Short Description */}
      <div>
        <label htmlFor="short_description" className={labelClass}>Short Description</label>
        <textarea
          id="short_description"
          name="short_description"
          value={form.short_description}
          onChange={handleChange}
          className={`${inputClass} h-20 resize-none`}
          placeholder="Brief project description for cards..."
        />
      </div>

      {/* Problem */}
      <div>
        <label htmlFor="problem" className={labelClass}>Problem</label>
        <textarea
          id="problem"
          name="problem"
          value={form.problem}
          onChange={handleChange}
          className={`${inputClass} h-28 resize-none`}
          placeholder="What problem does this project solve?"
        />
      </div>

      {/* Solution */}
      <div>
        <label htmlFor="solution" className={labelClass}>Solution</label>
        <textarea
          id="solution"
          name="solution"
          value={form.solution}
          onChange={handleChange}
          className={`${inputClass} h-28 resize-none`}
          placeholder="How did you solve it?"
        />
      </div>

      {/* Tools */}
      <div>
        <label htmlFor="tools" className={labelClass}>Tools (comma-separated)</label>
        <input
          id="tools"
          name="tools"
          value={form.tools}
          onChange={handleChange}
          className={inputClass}
          placeholder="LangGraph, Python, n8n, Supabase"
        />
      </div>

      {/* Result */}
      <div>
        <label htmlFor="result" className={labelClass}>Result</label>
        <textarea
          id="result"
          name="result"
          value={form.result}
          onChange={handleChange}
          className={`${inputClass} h-28 resize-none`}
          placeholder="What was the outcome?"
        />
      </div>

      {/* URLs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="video_url" className={labelClass}>YouTube Video URL</label>
          <input
            id="video_url"
            name="video_url"
            value={form.video_url}
            onChange={handleChange}
            className={inputClass}
            placeholder="https://youtube.com/watch?v=..."
          />
        </div>
        <div>
          <label htmlFor="github_url" className={labelClass}>GitHub URL</label>
          <input
            id="github_url"
            name="github_url"
            value={form.github_url}
            onChange={handleChange}
            className={inputClass}
            placeholder="https://github.com/..."
          />
        </div>
      </div>

      {/* Cover Image */}
      <div>
        <label htmlFor="cover_image_url" className={labelClass}>Cover Image URL</label>
        <input
          id="cover_image_url"
          name="cover_image_url"
          value={form.cover_image_url}
          onChange={handleChange}
          className={inputClass}
          placeholder="https://..."
        />
        {form.cover_image_url && (
          <div className="mt-3 rounded-xl overflow-hidden border border-border max-w-xs">
            <img src={form.cover_image_url} alt="Cover preview" className="w-full h-32 object-cover" />
          </div>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
          {error}
        </div>
      )}

      {/* Submit */}
      <div className="flex items-center gap-4 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="btn-primary px-8 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading
            ? isEditing ? 'Saving...' : 'Creating...'
            : isEditing ? 'Save Changes' : 'Create Project'}
        </button>
        <button
          type="button"
          onClick={() => router.push('/admin')}
          className="btn-secondary px-6 py-3"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
