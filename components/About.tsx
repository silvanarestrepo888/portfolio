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
    <section id="about" className="relative">
      <BackgroundSystem variant="primary" overlay="light" className={SPACING.section.padding}>
        <div className={`${SPACING.container.margin} ${SPACING.container.maxWidth} relative ${SPACING.container.padding}`}>
        {/* Section Header */}
        <AnimatedSection delay={0.2} className="mb-16 md:mb-20 text-center">
          <motion.div 
            className="inline-flex items-center gap-6 text-sm font-light tracking-widest uppercase text-muted-foreground/80 mb-8"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div 
              className="w-16 h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
            <motion.span 
              className="px-4 py-1 border border-orange-500/20 rounded-full bg-orange-500/5"
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              01
            </motion.span>
            <motion.div 
              className="w-16 h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
          </motion.div>
          <motion.h2
            className={`font-serif ${FONT_WEIGHTS.extralight} text-center ${LETTER_SPACING.custom.heading} mb-6 text-foreground ${FONT_SIZES['7xl']}`}
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            About me
          </motion.h2>
        </AnimatedSection>

        {/* Main Content Grid */}
        <div className="grid items-center max-w-6xl mx-auto lg:grid-cols-[1fr_1.2fr] gap-20">
          {/* Text Content */}
          <StaggeredContainer className="flex flex-col items-start lg:pr-8 gap-8" staggerDelay={0.15}>
            <AnimatedSection direction="left" delay={0.3}>
              <div className="flex flex-col items-start gap-6">
                <motion.p 
                  className="text-foreground text-lg font-normal leading-relaxed tracking-wide"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                >
                  I believe the most compelling stories begin with <motion.em 
                    className="font-serif italic"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.8 }}
                  >
                    curiosity
                  </motion.em>—a spark that has carried me across continents blending perspectives from anthropology to business, innovation to experience design.
                </motion.p>
                <motion.p 
                  className="text-foreground text-lg font-normal leading-relaxed tracking-wide"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                >
                  At my core, I am an <motion.strong 
                    className="font-serif font-medium"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 1 }}
                  >
                    architect of invisible systems
                  </motion.strong>, designing experiences that touch the human soul.
                </motion.p>
              </div>
            </AnimatedSection>

            {/* Quote Block */}
            <AnimatedSection direction="up" delay={0.6}>
              <motion.div 
                className="relative px-6 py-8 glass-morphism rounded-2xl border-l-4 border-orange-500"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
                }}
                transition={{ duration: 0.3 }}
              >
                <motion.blockquote 
                  className="mb-4 text-foreground text-lg font-light leading-[1.8] tracking-[0.025em] font-serif italic"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                >
                  "The art of MY CRAFT lies in listening to the unspoken, seeing the invisible, and touching the intangible essence of human desire."
                </motion.blockquote>
                <motion.div 
                  className="text-sm font-sans font-medium tracking-wider uppercase text-muted-foreground"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 1.2 }}
                >
                  — Silvana
                </motion.div>
              </motion.div>
            </AnimatedSection>

            <AnimatedSection direction="left" delay={0.8}>
              <p className="text-foreground text-lg font-normal leading-[1.65] tracking-[0.025em]">
                From wellness platforms to AI-driven systems empowering 31,000+ developers worldwide—my mission remains: <em className="font-serif italic">connecting strategic goals with human perspective</em>.
              </p>
            </AnimatedSection>
          </StaggeredContainer>

          {/* Portrait Image */}
          <AnimatedSection direction="right" delay={0.5} className="flex justify-center relative lg:pl-8">
            <motion.div 
              className="relative w-full max-w-[500px] group"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {/* Decorative Grid Background */}
              <motion.div 
                className="absolute -inset-8 opacity-10"
                initial={{ opacity: 0, rotate: -10 }}
                whileInView={{ opacity: 0.1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.8 }}
              >
                <div className="grid grid-cols-4 h-full gap-2">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="bg-primary/20 rounded-sm"
                      initial={{ scale: 0, rotate: 90 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: 0.8 + (i * 0.05),
                        ease: "easeOut"
                      }}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Glow Effect */}
              <motion.div 
                className="absolute -inset-6 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 rounded-3xl blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                whileHover={{ opacity: 1 }}
              />

              {/* Portrait Container */}
              <motion.div 
                className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl"
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 5,
                  rotateX: 5
                }}
                transition={{ duration: 0.3 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <motion.div
                  initial={{ scale: 1.2, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 1 }}
                >
                  <Image
                    src="/silvana-portrait-transparent.png"
                    alt="A portrait of Silvana Restrepo with a transparent background."
                    fill
                    className="object-cover transition-all duration-700 group-hover:scale-105 filter group-hover:saturate-110"
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                </motion.div>
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  whileHover={{ opacity: 1 }}
                />
              </motion.div>
            </motion.div>
          </AnimatedSection>
        </div>
        </div>
      </BackgroundSystem>
    </section>
  )
}