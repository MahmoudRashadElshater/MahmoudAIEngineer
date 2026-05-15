import { createClient } from '@/lib/supabase/server'
import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import FeaturedProjects from '@/components/FeaturedProjects'
import ProjectsSection from '@/components/ProjectsSection'
import ServicesSection from '@/components/ServicesSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

export default async function Home() {
  const supabase = await createClient()

  // Fetch all projects with their categories
  const { data: projects } = await supabase
    .from('projects')
    .select('*, categories(name, slug)')
    .order('created_at', { ascending: false })

  // Fetch categories
  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .order('name')

  // Filter featured projects
  const featuredProjects = (projects || []).filter((p) => p.featured)

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <FeaturedProjects projects={featuredProjects} />
        <ProjectsSection
          projects={projects || []}
          categories={categories || []}
        />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
