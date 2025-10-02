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
    <section id="hero" className="relative">
      <BackgroundSystem variant="hero" overlay="none" className={`min-h-screen flex items-center justify-center ${SPACING.container.padding}`}>
        {/* Portrait Overlay */}
        <motion.div 
          className="absolute inset-0 opacity-5 z-5"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 0.05, scale: 1 }}
          transition={{ duration: 2, ease: [0.25, 0.25, 0, 1] }}
        >
          <Image
            src="/silvana-portrait-transparent.png"
            alt="Silvana Restrepo"
            fill
            className="object-cover object-top"
            sizes="100vw"
            priority
          />
        </motion.div>

        {/* Main Content */}
        <div className={`relative z-10 ${SPACING.container.maxWidth} ${SPACING.container.margin} text-center`}>
          <div className="relative mb-8">
            {/* Geometric Pattern Background */}
            <motion.div 
              className="absolute inset-0 opacity-5"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.05, scale: 1 }}
              transition={{ duration: 1.5, delay: 0.5 }}
            >
              <div className="grid grid-cols-8 gap-1 h-full">
                {Array.from({ length: 64 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="bg-orange-500"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: 0.5 + (i * 0.01),
                      duration: 0.3,
                      ease: "easeOut"
                    }}
                  />
                ))}
              </div>
            </motion.div>

            {/* Main Title - EXPERIENCE */}
            <div className="overflow-hidden">
            <motion.h1
              className={`${FONT_SIZES['9xl']} ${FONT_WEIGHTS.bold} ${LINE_HEIGHTS.none} ${LETTER_SPACING.tight} text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-orange-600 to-orange-400 relative mb-4`}
                initial={{ y: 200, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ 
                  duration: 1.4, 
                  delay: 0.2,
                  ease: [0.16, 0.16, 0, 1] 
                }}
              >
                {"EXPERIENCE".split("").map((letter, i) => (
                  <motion.span
                    key={i}
                    custom={i}
                    variants={letterVariants}
                    initial="hidden"
                    animate="visible"
                    className="inline-block"
                  >
                    {letter}
                  </motion.span>
                ))}
                <motion.div 
                         className="absolute bottom-2 left-1/4 w-1 bg-gradient-to-t from-orange-500 to-transparent"
                  initial={{ height: 0 }}
                  animate={{ height: 32 }}
                  transition={{ duration: 1.0, delay: 1.8, ease: [0.16, 0.16, 0, 1] }}
                />
              </motion.h1>
            </div>

            {/* Subtitle - ARCHITECT */}
            <div className="overflow-hidden">
            <motion.h1
              className={`${FONT_SIZES['7xl']} ${FONT_WEIGHTS.light} ${LINE_HEIGHTS.none} ${LETTER_SPACING.wide} text-foreground/80`}
                initial={{ x: 200, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ 
                  duration: 1, 
                  delay: 1.5,
                  ease: [0.25, 0.25, 0, 1] 
                }}
              >
                {"ARCHITECT".split("").map((letter, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 1.5 + (i * 0.05),
                      duration: 0.5,
                      ease: "easeOut"
                    }}
                    className="inline-block"
                  >
                    {letter}
                  </motion.span>
                ))}
              </motion.h1>
            </div>

            {/* Decorative Elements */}
            <motion.div 
              className="absolute left-0 right-0 -bottom-4 flex items-center justify-center gap-4"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 2.5 }}
            >
              <motion.div 
                className="w-24 h-px bg-gradient-to-r from-transparent to-primary/30"
                initial={{ width: 0 }}
                animate={{ width: 96 }}
                transition={{ duration: 0.8, delay: 2.5 }}
              />
              <motion.div 
                className="w-2 h-2 rounded-full bg-orange-500/40"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 3 }}
              />
              <motion.div 
                className="w-24 h-px bg-gradient-to-l from-transparent to-primary/30"
                initial={{ width: 0 }}
                animate={{ width: 96 }}
                transition={{ duration: 0.8, delay: 2.5 }}
              />
            </motion.div>
          </div>

        {/* CTA Buttons */}
        <motion.div
          className={`flex flex-col sm:flex-row items-center justify-center ${SPACING.element.large} mb-16`}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.a
              href="#projects"
              className="inline-flex items-center justify-center px-8 py-3 bg-orange-500 text-white font-medium rounded-lg transition-all duration-200 hover:bg-orange-600"
              variants={itemVariants}
              whileHover={ANIMATIONS.hover.lift}
              whileTap={{ scale: 0.95 }}
            >
              View My Work
            </motion.a>
            <motion.a
              href="#about"
              className="inline-flex items-center justify-center px-8 py-3 text-foreground font-medium border border-orange-500/20 rounded-lg transition-all duration-200 hover:border-orange-500/40 hover:bg-orange-500/5"
              variants={itemVariants}
              whileHover={ANIMATIONS.hover.scale}
              whileTap={{ scale: 0.95 }}
            >
              About Me
            </motion.a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 3.5 }}
        >
          <motion.div 
            className="flex flex-col items-center gap-2"
            animate={{ y: [0, 10, 0] }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className="w-px h-8 bg-border"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div>
          </motion.div>
        </motion.div>
      </BackgroundSystem>
    </section>
  )
}