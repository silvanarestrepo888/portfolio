'use client'

import { Mail, Linkedin, ArrowUpRight } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="relative py-20 md:py-24 lg:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950" />
      <div className="absolute inset-0 opacity-[0.04]">
        <div className="grid grid-cols-8 gap-6 h-full">
          {Array.from({ length: 64 }).map((_, i) => (
            <div key={i} className="bg-white rounded-sm" />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 text-center">
        {/* Section label */}
        <div className="inline-flex items-center gap-4 text-sm font-medium tracking-[0.2em] uppercase text-neutral-400 mb-8">
          <div className="w-8 h-px bg-gradient-to-r from-orange-500 to-transparent" />
          <span>Get in Touch</span>
          <div className="w-8 h-px bg-gradient-to-l from-orange-500 to-transparent" />
        </div>

        <h2 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-white mb-6">
          Let's work together
        </h2>

        <p className="text-xl font-light leading-relaxed text-neutral-300 max-w-2xl mx-auto mb-12">
          Open to select consulting engagements, advisory roles, and strategic design leadership opportunities across global markets.
        </p>

        {/* CTA row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="mailto:silvanarestrepo888@gmail.com"
            className="inline-flex items-center gap-3 px-8 py-4 bg-orange-500 text-white rounded-2xl font-semibold text-lg hover:bg-orange-600 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 w-full sm:w-auto justify-center"
          >
            <Mail className="w-5 h-5" />
            Send an Email
          </a>
          <a
            href="https://linkedin.com/in/silvanarestrepo"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 border border-neutral-600 text-neutral-200 rounded-2xl font-semibold text-lg hover:border-orange-500 hover:text-orange-400 transition-all duration-300 hover:-translate-y-1 w-full sm:w-auto justify-center"
          >
            <Linkedin className="w-5 h-5" />
            Connect on LinkedIn
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Email display */}
        <p className="text-neutral-500 text-sm tracking-wide">
          silvanarestrepo888@gmail.com
        </p>
      </div>
    </section>
  )
}
