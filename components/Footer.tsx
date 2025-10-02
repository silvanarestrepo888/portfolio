import BackgroundSystem from './BackgroundSystem'
import { Mail, Linkedin, Github, ArrowUpRight } from 'lucide-react'
import { FONT_SIZES, FONT_WEIGHTS, LINE_HEIGHTS, LETTER_SPACING, SPACING } from '../lib/design-constants'

export default function Footer() {
  return (
    <section id="footer" className="relative">
      <BackgroundSystem variant="primary" overlay="light" className="py-16 md:py-20">
        <div className={`${SPACING.container.maxWidth} ${SPACING.container.margin} ${SPACING.container.padding}`}>
          {/* Inspirational Quote */}
          <div className="text-center mb-12">
            <p className="text-lg md:text-xl font-light text-muted-foreground italic max-w-3xl mx-auto">
              "Transforming business vision into human experiences—where strategic design meets operational excellence and technological possibility."
            </p>
          </div>

          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
            {/* Brand & Contact */}
            <div className="space-y-4">
              <a className="inline-block group" href="/">
                <div className="space-y-1">
                  <span className="text-2xl font-light tracking-wide text-foreground">silvana.</span>
                  <div className="text-xs font-medium tracking-[0.2em] uppercase text-muted-foreground">Experience Architect</div>
                </div>
              </a>
              <a href="mailto:silvanarestrepo888@gmail.com" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-orange-500 transition-colors duration-200">
                <Mail className="w-4 h-4" />
                silvanarestrepo888@gmail.com
              </a>
            </div>

            {/* Navigation */}
            <nav className="space-y-2">
              <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground mb-3">Navigate</h4>
              <div className="grid grid-cols-2 gap-2">
                <a className="text-sm text-foreground/80 hover:text-orange-500 transition-colors duration-200 py-1" href="#about">About</a>
                <a className="text-sm text-foreground/80 hover:text-orange-500 transition-colors duration-200 py-1" href="#projects">Projects</a>
                <a className="text-sm text-foreground/80 hover:text-orange-500 transition-colors duration-200 py-1" href="#experience">Experience</a>
                <a className="text-sm text-foreground/80 hover:text-orange-500 transition-colors duration-200 py-1" href="#services">Services</a>
              </div>
            </nav>

            {/* Connect & CTA */}
            <div className="space-y-4">
              <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground mb-3">Connect</h4>
              <div className="flex gap-4">
                <a href="https://linkedin.com/in/silvanarestrepo" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg border border-border bg-background hover:bg-muted hover:border-orange-500 transition-all duration-200">
                  <Linkedin className="w-4 h-4 text-muted-foreground hover:text-orange-500" />
                </a>
                <a href="https://github.com/srestrepo888" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg border border-border bg-background hover:bg-muted hover:border-orange-500 transition-all duration-200">
                  <Github className="w-4 h-4 text-muted-foreground hover:text-orange-500" />
                </a>
              </div>
              <a href="#hero" className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg font-medium text-sm hover:bg-orange-600 transition-colors duration-200">
                Let's Work Together
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-xs text-muted-foreground">
              © 2025 Silvana Restrepo. All rights reserved.
            </div>
            <div className="flex gap-6 text-xs text-muted-foreground">
              <a className="hover:text-orange-500 transition-colors" href="/privacy">Privacy</a>
              <a className="hover:text-orange-500 transition-colors" href="/terms">Terms</a>
            </div>
          </div>
        </div>
      </BackgroundSystem>
    </section>
  )
}