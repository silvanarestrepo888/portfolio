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

              {/* Main Headline */}
              <motion.h1 
                className="text-6xl md:text-7xl lg:text-8xl font-light leading-[0.9] tracking-tight text-slate-900"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Experience
                <br />
                <span className="text-orange-500 font-normal">Architect</span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p 
                className="text-xl md:text-2xl font-light leading-relaxed text-slate-600 max-w-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                Transforming business vision into human experiences—where strategic design meets operational excellence.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div 
                className="flex flex-col sm:flex-row gap-4 pt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <motion.a
                  href="#projects"
                  className="inline-flex items-center justify-center px-8 py-4 bg-orange-500 text-white font-medium rounded-lg transition-all duration-300 hover:bg-orange-600 hover:shadow-lg hover:-translate-y-1"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  View My Work
                </motion.a>
                <motion.a
                  href="#about"
                  className="inline-flex items-center justify-center px-8 py-4 text-slate-700 font-medium border border-slate-300 rounded-lg transition-all duration-300 hover:border-orange-500 hover:text-orange-500 hover:shadow-md hover:-translate-y-1"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  About Me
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