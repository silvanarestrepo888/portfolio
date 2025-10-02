'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import BackgroundSystem from './BackgroundSystem'
import AnimatedSection from './animations/AnimatedSection'
import StaggeredContainer from './animations/StaggeredContainer'
import { DESIGN_SYSTEM } from '../lib/design-system'
import { FONT_SIZES, FONT_WEIGHTS, LINE_HEIGHTS, LETTER_SPACING, SPACING } from '../lib/design-constants'

export default function About() {
  return (
    <section id="about" className="relative py-20 md:py-24 lg:py-32">
      {/* Background with subtle pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-slate-100">
        <div className="absolute inset-0 opacity-[0.02]">
          <div className="grid grid-cols-8 gap-8 h-full">
            {Array.from({ length: 64 }).map((_, i) => (
              <div key={i} className="bg-slate-900 rounded-sm" />
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="inline-flex items-center gap-4 text-sm font-medium tracking-[0.2em] uppercase text-slate-500 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="w-8 h-px bg-gradient-to-r from-orange-500 to-transparent" />
            <span>02</span>
            <div className="w-8 h-px bg-gradient-to-l from-orange-500 to-transparent" />
          </motion.div>
          
          <motion.h2
            className="text-5xl md:text-6xl lg:text-7xl font-light leading-tight tracking-tight text-slate-900 mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            About me
          </motion.h2>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          {/* Text Content */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Main Description */}
            <motion.p 
              className="text-lg md:text-xl font-light leading-relaxed text-slate-600"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              I believe the most compelling stories begin with <em className="font-serif italic text-orange-500">curiosity</em>—the kind that questions the status quo and imagines what could be. As an Experience Architect, I transform business vision into human experiences that resonate, inspire, and drive meaningful change.
            </motion.p>

            {/* Key Points */}
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                <p className="text-slate-600 leading-relaxed">
                  <strong className="text-slate-900">Strategic Vision:</strong> I help organizations define their purpose and translate it into actionable strategies that align teams and drive results.
                </p>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                <p className="text-slate-600 leading-relaxed">
                  <strong className="text-slate-900">Human-Centered Design:</strong> Every solution starts with understanding the people who will use it, ensuring experiences that feel intuitive and meaningful.
                </p>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                <p className="text-slate-600 leading-relaxed">
                  <strong className="text-slate-900">Operational Excellence:</strong> I bridge the gap between strategy and execution, creating systems that deliver consistent, high-quality experiences.
                </p>
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div 
              className="pt-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <motion.a
                href="#projects"
                className="inline-flex items-center gap-2 text-orange-500 font-medium hover:text-orange-600 transition-colors duration-300"
                whileHover={{ x: 4 }}
              >
                View my work
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Image Content */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/silvana-portrait-transparent.png"
                alt="Silvana Restrepo - Experience Architect"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent" />
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-orange-500/10 rounded-full blur-xl" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-amber-500/10 rounded-full blur-xl" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}