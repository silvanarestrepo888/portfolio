'use client'

import BackgroundSystem from './BackgroundSystem'
import { Mail, Linkedin, Github, ArrowUpRight } from 'lucide-react'
import { FONT_SIZES, FONT_WEIGHTS, LINE_HEIGHTS, LETTER_SPACING, SPACING } from '../lib/design-constants'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section id="footer" className="relative bg-neutral-900 text-white py-20 md:py-24">
      {/* Sophisticated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900">
        <div className="absolute inset-0 opacity-[0.05]">
          <div className="grid grid-cols-8 gap-6 h-full">
            {Array.from({ length: 64 }).map((_, i) => (
              <div key={i} className="bg-white rounded-sm" />
            ))}
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
        {/* Inspirational Quote */}
        <div className="text-center mb-16">
          <p className="text-xl md:text-2xl font-light text-neutral-300 italic max-w-4xl mx-auto leading-relaxed">
            "Transforming business vision into human experiences—where strategic design meets operational excellence and technological possibility."
          </p>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="text-3xl font-semibold mb-4">Silvana Restrepo</h3>
              <p className="text-neutral-300 leading-relaxed text-lg mb-6 max-w-lg">
                Experience Architect transforming business vision into human experiences through strategic design, operational excellence, and cultural innovation across global markets.
              </p>
              
              {/* Social Links */}
              <div className="flex space-x-6">
                <a 
                  href="https://linkedin.com/in/silvanarestrepo" 
                  className="text-neutral-400 hover:text-primary transition-colors duration-300 hover:scale-110 transform"
                >
                  <Linkedin className="w-6 h-6" />
                </a>
                <a 
                  href="https://github.com/srestrepo888" 
                  className="text-neutral-400 hover:text-primary transition-colors duration-300 hover:scale-110 transform"
                >
                  <Github className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-8">
            <div>
              <h4 className="text-xl font-semibold mb-6">Navigation</h4>
              <ul className="space-y-4">
                <li>
                  <a href="#about" className="text-neutral-300 hover:text-primary transition-colors duration-300 text-lg">
                    About
                  </a>
                </li>
                <li>
                  <a href="#projects" className="text-neutral-300 hover:text-primary transition-colors duration-300 text-lg">
                    Projects
                  </a>
                </li>
                <li>
                  <a href="#experience" className="text-neutral-300 hover:text-primary transition-colors duration-300 text-lg">
                    Experience
                  </a>
                </li>
                <li>
                  <a href="#services" className="text-neutral-300 hover:text-primary transition-colors duration-300 text-lg">
                    Services
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h4 className="text-xl font-semibold mb-6">Get in Touch</h4>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <a href="mailto:silvanarestrepo888@gmail.com" className="text-neutral-300 hover:text-primary transition-colors duration-300">
                    silvanarestrepo888@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-neutral-300">Available for select projects</span>
                </div>
              </div>
              
              {/* CTA Button */}
              <div className="mt-6">
                <a 
                  href="#hero" 
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-2xl font-semibold hover:bg-primary-dark transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                >
                  Let's Work Together
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Sophisticated Bottom Bar */}
        <div className="pt-8 border-t border-neutral-700">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            <div className="text-center lg:text-left">
              <p className="text-neutral-400 text-sm mb-2">
                © 2024 Silvana Restrepo. All rights reserved.
              </p>
              <p className="text-neutral-500 text-xs">
                Crafted with precision and built with Next.js & Tailwind CSS
              </p>
            </div>
            
            {/* Scroll to Top Button */}
            <button
              onClick={scrollToTop}
              className="group flex items-center gap-2 text-neutral-400 hover:text-primary transition-colors duration-300 hover:scale-105 transform"
            >
              <span className="text-sm font-medium">Back to top</span>
              <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-1 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}