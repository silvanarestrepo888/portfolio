'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import BackgroundSystem from './BackgroundSystem'
import { DESIGN_SYSTEM } from '../lib/design-system'
import { FONT_SIZES, FONT_WEIGHTS, LINE_HEIGHTS, LETTER_SPACING, SPACING, ANIMATIONS } from '../lib/design-constants'

export default function Hero() {
  const letterVariants = {
    hidden: ANIMATIONS.fadeIn.initial,
    visible: (i: number) => ({
      ...ANIMATIONS.fadeIn.animate,
      transition: {
        duration: ANIMATIONS.fadeIn.transition.duration,
        ease: ANIMATIONS.fadeIn.transition.ease as any,
        delay: i * 0.1
      }
    })
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 1.2
      }
    }
  }

  const itemVariants = {
    hidden: ANIMATIONS.fadeIn.initial,
    visible: {
      ...ANIMATIONS.fadeIn.animate,
      transition: {
        duration: ANIMATIONS.fadeIn.transition.duration,
        ease: ANIMATIONS.fadeIn.transition.ease as any
      }
    }
  }

  return (
    <section id="hero" className="relative min-h-screen">
      {/* Sophisticated Background with Geometric Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-slate-100">
        {/* Geometric Pattern Overlay */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="grid grid-cols-12 gap-4 h-full">
            {Array.from({ length: 144 }).map((_, i) => (
              <div key={i} className="bg-slate-900 rounded-sm" />
            ))}
          </div>
        </div>
        
        {/* Subtle Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-amber-500/5" />
        <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Column - Text Content */}
            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Section Number */}
              <motion.div 
                className="inline-flex items-center gap-4 text-sm font-medium tracking-[0.2em] uppercase text-slate-500"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="w-8 h-px bg-gradient-to-r from-orange-500 to-transparent" />
                <span>01</span>
                <div className="w-8 h-px bg-gradient-to-l from-orange-500 to-transparent" />
              </motion.div>

              {/* Main Headline - Landor Sophistication */}
              <motion.h1 
                className="text-7xl md:text-8xl lg:text-9xl font-light leading-[0.85] tracking-[-0.02em] text-neutral-900"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="block font-extralight">Experience</span>
                <span className="block font-light text-primary mt-2">Architect</span>
              </motion.h1>

              {/* Sophisticated Subtitle */}
              <motion.div 
                className="mt-8 max-w-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="text-2xl md:text-3xl font-light leading-[1.4] text-neutral-700 mb-6">
                  Transforming business vision into human experiences—where strategic design meets operational excellence and technological possibility.
                </p>
                <div className="flex items-center gap-4 text-sm font-medium text-neutral-500 uppercase tracking-[0.15em]">
                  <span>Strategic Design</span>
                  <div className="w-8 h-px bg-gradient-to-r from-primary to-transparent"></div>
                  <span>Experience Architecture</span>
                  <div className="w-8 h-px bg-gradient-to-r from-primary to-transparent"></div>
                  <span>Digital Transformation</span>
                </div>
              </motion.div>

              {/* Sophisticated CTA Buttons */}
              <motion.div 
                className="flex flex-col sm:flex-row gap-6 pt-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.a
                  href="#projects"
                  className="group relative inline-flex items-center justify-center px-10 py-4 bg-primary text-white font-medium rounded-2xl transition-all duration-500 hover:bg-primary-dark hover:shadow-2xl hover:-translate-y-2 overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="relative z-10">View My Work</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-light to-primary-dark opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <motion.div 
                    className="absolute inset-0 bg-white/20 scale-0 group-hover:scale-100 transition-transform duration-500"
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                  />
                </motion.a>
                
                <motion.a
                  href="#about"
                  className="group inline-flex items-center justify-center px-10 py-4 text-neutral-700 font-medium border-2 border-neutral-300 rounded-2xl transition-all duration-500 hover:border-primary hover:text-primary hover:shadow-xl hover:-translate-y-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="group-hover:translate-x-1 transition-transform duration-300">About Me</span>
                  <motion.svg 
                    className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                    initial={{ x: 0 }}
                    whileHover={{ x: 4 }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </motion.svg>
                </motion.a>
              </motion.div>
            </motion.div>

            {/* Right Column - Portrait Image */}
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative aspect-[4/5] max-w-md mx-auto">
                {/* Image Container with Sophisticated Styling */}
                <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="/silvana-portrait-transparent.png"
                    alt="Silvana Restrepo - Experience Architect"
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority
                  />
                  
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent" />
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-orange-500/10 rounded-full blur-xl" />
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-amber-500/10 rounded-full blur-xl" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.2 }}
      >
        <motion.div 
          className="flex flex-col items-center gap-2 text-slate-400"
          animate={{ y: [0, 8, 0] }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <div className="w-px h-8 bg-slate-300" />
          <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
        </motion.div>
      </motion.div>
    </section>
  )
}