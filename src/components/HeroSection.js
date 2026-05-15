import AnimateOnScroll from './AnimateOnScroll'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center grid-bg overflow-hidden">
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container text-center relative z-10 py-32">
        <AnimateOnScroll>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-bg-secondary/50 backdrop-blur-sm mb-8">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-text-secondary font-mono tracking-wide">
              AVAILABLE FOR PROJECTS
            </span>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll delay={100}>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-6">
            <span className="gradient-text">AI Engineer</span>
            <br />
            <span className="text-text-primary">&amp; Automation Specialist</span>
          </h1>
        </AnimateOnScroll>

        <AnimateOnScroll delay={200}>
          <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed">
            I build AI agents and automation systems that transform business
            workflows into scalable infrastructure.
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll delay={300}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#projects" className="btn-primary text-base px-8 py-3.5">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0-4-4m4 4-4 4" />
              </svg>
              View Projects
            </a>
            <a href="#contact" className="btn-secondary text-base px-8 py-3.5">
              Work With Me
            </a>
          </div>
        </AnimateOnScroll>

        {/* Scroll Indicator */}
        <AnimateOnScroll delay={600}>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
            <span className="text-xs text-text-muted tracking-widest">SCROLL</span>
            <div className="w-5 h-8 rounded-full border border-text-muted/30 flex items-start justify-center p-1">
              <div className="w-1 h-2 rounded-full bg-accent animate-bounce" />
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  )
}
