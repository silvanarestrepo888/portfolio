'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen" style={{ backgroundColor: '#FDF7F5' }}>
      {/* Sophisticated Background Pattern - Matching Screenshots */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="grid grid-cols-8 gap-8 h-full">
          {Array.from({ length: 64 }).map((_, i) => (
            <div key={i} className="rounded-sm" style={{ backgroundColor: '#5C4F4A' }} />
          ))}
        </div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            
            {/* Left Column - Text Content */}
            <motion.div 
              className="space-y-12"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              style={{ opacity: 1, transform: 'translateX(0)' }}
            >
              {/* Section Number */}
              <motion.div 
                className="inline-flex items-center gap-4 text-sm font-medium tracking-[0.2em] uppercase"
                style={{ color: '#5C4F4A', opacity: 1, transform: 'translateY(0)' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="w-8 h-px bg-gradient-to-r from-[#F4A460] to-transparent" />
                <span>01</span>
                <div className="w-8 h-px bg-gradient-to-l from-[#F4A460] to-transparent" />
              </motion.div>

              {/* Main Headline - EXACT Typography from Screenshots */}
              <motion.div 
                className="space-y-2"
                style={{ opacity: 1, transform: 'translateY(0)' }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <h1 
                  className="font-light leading-[0.8] tracking-[-0.02em]"
                  style={{ 
                    fontSize: 'clamp(6rem, 12vw, 12rem)',
                    fontFamily: 'Libre Baskerville, serif',
                    color: '#5C4F4A',
                    textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                  }}
                >
                  EXPERIENCE
                </h1>
                <h2 
                  className="font-light leading-[0.85] tracking-[-0.025em]"
                  style={{ 
                    fontSize: 'clamp(4.5rem, 10vw, 10rem)',
                    fontFamily: 'Libre Baskerville, serif',
                    color: '#2C2C2C',
                    textShadow: '0 1px 2px rgba(0,0,0,0.1)'
                  }}
                >
                  ARCHITECT
                </h2>
              </motion.div>

              {/* Sophisticated Subtitle */}
              <motion.div 
                className="mt-12 max-w-2xl"
                style={{ opacity: 1, transform: 'translateY(0)' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <p 
                  className="text-2xl md:text-3xl font-light leading-[1.6] mb-8"
                  style={{ color: '#5C4F4A' }}
                >
                  Transforming business vision into human experiences—where strategic design meets operational excellence and technological possibility.
                </p>
                <div className="flex items-center gap-6 text-sm font-medium uppercase tracking-[0.15em]" style={{ color: '#5C4F4A' }}>
                  <span>Strategic Design</span>
                  <div className="w-8 h-px bg-gradient-to-r from-[#F4A460] to-transparent"></div>
                  <span>Experience Architecture</span>
                  <div className="w-8 h-px bg-gradient-to-r from-[#F4A460] to-transparent"></div>
                  <span>Digital Transformation</span>
                </div>
              </motion.div>

              {/* Sophisticated CTA Buttons */}
              <motion.div 
                className="flex flex-col sm:flex-row gap-6 pt-8"
                style={{ opacity: 1, transform: 'translateY(0)' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.a
                  href="#projects"
                  className="group relative inline-flex items-center justify-center px-12 py-4 text-white font-medium rounded-2xl transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 overflow-hidden"
                  style={{ backgroundColor: '#F4A460' }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="relative z-10">View My Work</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#F5B7B1] to-[#F8D7DA] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </motion.a>
                
                <motion.a
                  href="#about"
                  className="group inline-flex items-center justify-center px-12 py-4 font-medium border-2 rounded-2xl transition-all duration-500 hover:shadow-xl hover:-translate-y-2"
                  style={{ 
                    color: '#5C4F4A',
                    borderColor: '#E5E5E5'
                  }}
                  whileHover={{ 
                    scale: 1.05,
                    borderColor: '#F4A460',
                    color: '#F4A460'
                  }}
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
              style={{ opacity: 1, transform: 'translateX(0)' }}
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
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2C2C2C]/20 via-transparent to-transparent" />
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full blur-xl" style={{ backgroundColor: '#F4A460', opacity: 0.1 }} />
                <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full blur-xl" style={{ backgroundColor: '#F5B7B1', opacity: 0.1 }} />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        style={{ opacity: 1, transform: 'translateX(-50%) translateY(0)' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.2 }}
      >
        <motion.div 
          className="flex flex-col items-center gap-2"
          style={{ color: '#5C4F4A' }}
          animate={{ y: [0, 8, 0] }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <div className="w-px h-8" style={{ backgroundColor: '#E5E5E5' }} />
          <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#F4A460' }} />
        </motion.div>
      </motion.div>
    </section>
  )
}