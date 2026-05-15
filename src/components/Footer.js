import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-border py-12 mt-auto">
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent to-cyan-500 flex items-center justify-center text-white font-bold text-xs">
              ME
            </div>
            <span className="font-semibold text-text-primary text-sm">
              Mahmoud Elshater
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-text-muted">
            <a
              href="mailto:eng.mahmoud.rashad1990@gmail.com"
              className="hover:text-accent-light transition-colors"
            >
              Email
            </a>
            <a
              href="https://wa.me/201150183266"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent-light transition-colors"
            >
              WhatsApp
            </a>
            <a
              href="https://www.linkedin.com/in/mahmoud-rashad90/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent-light transition-colors"
            >
              LinkedIn
            </a>
          </div>

          {/* Copyright */}
          <p className="text-xs text-text-muted">
            © {new Date().getFullYear()} Mahmoud Elshater. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
