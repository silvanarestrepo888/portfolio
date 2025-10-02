'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import BackgroundSystem from './BackgroundSystem'
import { DESIGN_SYSTEM } from '../lib/design-system'
import { FONT_SIZES, FONT_WEIGHTS, LINE_HEIGHTS, LETTER_SPACING, SPACING } from '../lib/design-constants'

export default function Projects() {
  return (
    <section id="projects" className="relative py-20 md:py-24 lg:py-32">
      {/* Background with subtle pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-100 via-white to-slate-50">
        <div className="absolute inset-0 opacity-[0.02]">
          <div className="grid grid-cols-6 gap-6 h-full">
            {Array.from({ length: 36 }).map((_, i) => (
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
            <span>03</span>
            <div className="w-8 h-px bg-gradient-to-l from-orange-500 to-transparent" />
          </motion.div>
          
          <motion.h2
            className="text-5xl md:text-6xl lg:text-7xl font-light leading-tight tracking-tight text-slate-900 mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Projects
          </motion.h2>
          
          <motion.p 
            className="text-xl md:text-2xl font-light leading-relaxed text-slate-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            A selection of strategic consulting projects across various industries.
          </motion.p>
        </motion.div>

        {/* Sophisticated Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Project 1 - Johnson & Johnson - CHiME Care */}
          <motion.div
            className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-700 overflow-hidden border border-neutral-200/50"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -12, scale: 1.02 }}
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src="/kayanee-hero.png"
                alt="Johnson & Johnson CHiME Care - Ophthalmic Practice Innovation"
                fill
                className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700" />
              
              {/* Project Number Badge */}
              <div className="absolute top-6 right-6 w-12 h-12 bg-primary text-white rounded-2xl flex items-center justify-center text-lg font-semibold shadow-lg">
                01
              </div>
              
              {/* Hover Overlay Content */}
              <div className="absolute inset-0 flex items-end p-8 opacity-0 group-hover:opacity-100 transition-all duration-700">
                <div className="text-white">
                  <p className="text-sm font-medium text-white/90 mb-2">2022 • Johnson & Johnson Surgical Vision</p>
                  <p className="text-lg font-semibold">Elevating Ophthalmic Practices</p>
                </div>
              </div>
            </div>
            
            <div className="p-8">
              <div className="mb-4">
                <h3 className="text-2xl font-semibold text-neutral-900 mb-2 group-hover:text-primary transition-colors duration-300">
                  CHiME Care J&J
                </h3>
                <p className="text-sm font-medium text-primary uppercase tracking-[0.1em] mb-3">
                  Ophthalmic Practice Innovation
                </p>
              </div>
              
              <p className="text-neutral-600 leading-relaxed mb-6 text-lg">
                For optometrists and surgeons, precision is essential—every decision affects patient vision outcomes. CHiME Care was envisioned as an intelligent support system that guides practitioners through complex surgical workflows.
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {['Design Ops', 'Product Direction', 'Service Design'].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-neutral-100 text-neutral-700 text-sm font-medium rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
              
              <Link 
                href="/projects/chime-care"
                className="group/link inline-flex items-center text-primary font-semibold hover:text-primary-dark transition-all duration-300"
              >
                <span className="group-hover/link:translate-x-1 transition-transform duration-300">View Case Study</span>
                <motion.svg 
                  className="w-5 h-5 ml-2 group-hover/link:translate-x-1 transition-transform duration-300" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  initial={{ x: 0 }}
                  whileHover={{ x: 4 }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </motion.svg>
              </Link>
            </div>
          </motion.div>

          {/* Project 2 - Nomade Hotels */}
          <motion.div
            className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-700 overflow-hidden border border-neutral-200/50"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -12, scale: 1.02 }}
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src="/kayanee-hero.png"
                alt="Nomade Hotels - Luxury Hospitality Experience Design"
                fill
                className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700" />
              
              {/* Project Number Badge */}
              <div className="absolute top-6 right-6 w-12 h-12 bg-primary text-white rounded-2xl flex items-center justify-center text-lg font-semibold shadow-lg">
                02
              </div>
              
              {/* Hover Overlay Content */}
              <div className="absolute inset-0 flex items-end p-8 opacity-0 group-hover:opacity-100 transition-all duration-700">
                <div className="text-white">
                  <p className="text-sm font-medium text-white/90 mb-2">2021 • Nomade Hotels Group</p>
                  <p className="text-lg font-semibold">Luxury Hospitality Redefined</p>
                </div>
              </div>
            </div>
            
            <div className="p-8">
              <div className="mb-4">
                <h3 className="text-2xl font-semibold text-neutral-900 mb-2 group-hover:text-primary transition-colors duration-300">
                  Nomade Hotels
                </h3>
                <p className="text-sm font-medium text-primary uppercase tracking-[0.1em] mb-3">
                  Luxury Hospitality Experience Design
                </p>
              </div>
              
              <p className="text-neutral-600 leading-relaxed mb-6 text-lg">
                In the luxury hospitality space, every touchpoint must reflect the brand's essence. Nomade Hotels needed a comprehensive experience strategy that would differentiate them in a competitive market while maintaining operational excellence.
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {['Experience Strategy', 'Brand Architecture', 'Service Design'].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-neutral-100 text-neutral-700 text-sm font-medium rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
              
              <Link 
                href="/projects/nomade-hotels"
                className="group/link inline-flex items-center text-primary font-semibold hover:text-primary-dark transition-all duration-300"
              >
                <span className="group-hover/link:translate-x-1 transition-transform duration-300">View Case Study</span>
                <motion.svg 
                  className="w-5 h-5 ml-2 group-hover/link:translate-x-1 transition-transform duration-300" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  initial={{ x: 0 }}
                  whileHover={{ x: 4 }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </motion.svg>
              </Link>
            </div>
          </motion.div>

          {/* Project 3 - Parques Reunidos */}
          <motion.div
            className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-700 overflow-hidden border border-neutral-200/50"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -12, scale: 1.02 }}
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src="/kayanee-hero.png"
                alt="Parques Reunidos - Entertainment Industry Transformation"
                fill
                className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700" />
              
              {/* Project Number Badge */}
              <div className="absolute top-6 right-6 w-12 h-12 bg-primary text-white rounded-2xl flex items-center justify-center text-lg font-semibold shadow-lg">
                03
              </div>
              
              {/* Hover Overlay Content */}
              <div className="absolute inset-0 flex items-end p-8 opacity-0 group-hover:opacity-100 transition-all duration-700">
                <div className="text-white">
                  <p className="text-sm font-medium text-white/90 mb-2">2020 • Parques Reunidos Group</p>
                  <p className="text-lg font-semibold">Entertainment Industry Innovation</p>
                </div>
              </div>
            </div>
            
            <div className="p-8">
              <div className="mb-4">
                <h3 className="text-2xl font-semibold text-neutral-900 mb-2 group-hover:text-primary transition-colors duration-300">
                  Parques Reunidos
                </h3>
                <p className="text-sm font-medium text-primary uppercase tracking-[0.1em] mb-3">
                  Entertainment Industry Transformation
                </p>
              </div>
              
              <p className="text-neutral-600 leading-relaxed mb-6 text-lg">
                The entertainment industry faced unprecedented challenges during the pandemic. Parques Reunidos needed a comprehensive digital transformation strategy to reimagine guest experiences and operational efficiency across their global theme park portfolio.
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {['Digital Transformation', 'Customer Experience', 'Operational Excellence'].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-neutral-100 text-neutral-700 text-sm font-medium rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
              
              <Link 
                href="/projects/parques-reunidos"
                className="group/link inline-flex items-center text-primary font-semibold hover:text-primary-dark transition-all duration-300"
              >
                <span className="group-hover/link:translate-x-1 transition-transform duration-300">View Case Study</span>
                <motion.svg 
                  className="w-5 h-5 ml-2 group-hover/link:translate-x-1 transition-transform duration-300" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  initial={{ x: 0 }}
                  whileHover={{ x: 4 }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </motion.svg>
              </Link>
            </div>
          </motion.div>

          {/* Project 4 - Globant */}
          <motion.div
            className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-700 overflow-hidden border border-neutral-200/50"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -12, scale: 1.02 }}
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src="/kayanee-hero.png"
                alt="Globant - AI-Driven Platform Development"
                fill
                className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700" />
              
              {/* Project Number Badge */}
              <div className="absolute top-6 right-6 w-12 h-12 bg-primary text-white rounded-2xl flex items-center justify-center text-lg font-semibold shadow-lg">
                04
              </div>
              
              {/* Hover Overlay Content */}
              <div className="absolute inset-0 flex items-end p-8 opacity-0 group-hover:opacity-100 transition-all duration-700">
                <div className="text-white">
                  <p className="text-sm font-medium text-white/90 mb-2">2019-2021 • Globant</p>
                  <p className="text-lg font-semibold">Empowering 31,000+ Developers</p>
                </div>
              </div>
            </div>
            
            <div className="p-8">
              <div className="mb-4">
                <h3 className="text-2xl font-semibold text-neutral-900 mb-2 group-hover:text-primary transition-colors duration-300">
                  Globant
                </h3>
                <p className="text-sm font-medium text-primary uppercase tracking-[0.1em] mb-3">
                  AI-Driven Platform Development
                </p>
              </div>
              
              <p className="text-neutral-600 leading-relaxed mb-6 text-lg">
                At Globant, I led the development of AI-driven platforms that empowered over 31,000 developers worldwide. The challenge was creating intuitive experiences that would scale across diverse teams while maintaining the human touch in technology adoption.
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {['AI/ML Platforms', 'Developer Experience', 'Scale Design'].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-neutral-100 text-neutral-700 text-sm font-medium rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
              
              <Link 
                href="/projects/globant"
                className="group/link inline-flex items-center text-primary font-semibold hover:text-primary-dark transition-all duration-300"
              >
                <span className="group-hover/link:translate-x-1 transition-transform duration-300">View Case Study</span>
                <motion.svg 
                  className="w-5 h-5 ml-2 group-hover/link:translate-x-1 transition-transform duration-300" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  initial={{ x: 0 }}
                  whileHover={{ x: 4 }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </motion.svg>
              </Link>
            </div>
          </motion.div>

          {/* Project 5 - Kayanee */}
          <motion.div
            className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-700 overflow-hidden border border-neutral-200/50"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -12, scale: 1.02 }}
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src="/kayanee-hero.png"
                alt="Kayanee - Wellness Platform for Women in Saudi Arabia"
                fill
                className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700" />
              
              {/* Project Number Badge */}
              <div className="absolute top-6 right-6 w-12 h-12 bg-primary text-white rounded-2xl flex items-center justify-center text-lg font-semibold shadow-lg">
                05
              </div>
              
              {/* Hover Overlay Content */}
              <div className="absolute inset-0 flex items-end p-8 opacity-0 group-hover:opacity-100 transition-all duration-700">
                <div className="text-white">
                  <p className="text-sm font-medium text-white/90 mb-2">2023 • Kayanee</p>
                  <p className="text-lg font-semibold">Empowering Women in Saudi Arabia</p>
                </div>
              </div>
            </div>
            
            <div className="p-8">
              <div className="mb-4">
                <h3 className="text-2xl font-semibold text-neutral-900 mb-2 group-hover:text-primary transition-colors duration-300">
                  Kayanee
                </h3>
                <p className="text-sm font-medium text-primary uppercase tracking-[0.1em] mb-3">
                  Wellness Platform for Women in Saudi Arabia
                </p>
              </div>
              
              <p className="text-neutral-600 leading-relaxed mb-6 text-lg">
                Kayanee represents a groundbreaking wellness platform designed specifically for women in Saudi Arabia. The challenge was creating a culturally sensitive, empowering experience that would resonate with local women while providing access to essential wellness resources.
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {['Cultural Design', 'Women\'s Wellness', 'Saudi Market'].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-neutral-100 text-neutral-700 text-sm font-medium rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
              
              <Link 
                href="/projects/kayanee"
                className="group/link inline-flex items-center text-primary font-semibold hover:text-primary-dark transition-all duration-300"
              >
                <span className="group-hover/link:translate-x-1 transition-transform duration-300">View Case Study</span>
                <motion.svg 
                  className="w-5 h-5 ml-2 group-hover/link:translate-x-1 transition-transform duration-300" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  initial={{ x: 0 }}
                  whileHover={{ x: 4 }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </motion.svg>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}