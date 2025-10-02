'use client'

import { motion } from 'framer-motion'
import BackgroundSystem from './BackgroundSystem'

export default function Experience() {
  const experiences = [
    {
      years: "2023—2025",
      role: "Business Partner",
      company: "Globant",
      description: "Orchestrating enterprise-scale digital initiatives for global brands."
    },
    {
      years: "2020—2023", 
      role: "Experience Designer",
      company: "Globant",
      description: "Architecting physical-digital systems across healthcare, retail, and wellness."
    },
    {
      years: "2019—2020",
      role: "Business Engagement Lead",
      company: "Centre for Fourth Industrial Revolution-WEF",
      description: "Developing frameworks connecting technology with governance approaches."
    },
    {
      years: "2018—2019",
      role: "Strategic Design Director", 
      company: "Designit a WIPRO Company",
      description: "Leading regional operations and transforming business complexity."
    },
    {
      years: "2016—2018",
      role: "Marketing Director",
      company: "Grupo Éxito",
      description: "Transforming retail destinations through 1,000+ brand partnerships."
    },
    {
      years: "2013—2016",
      role: "Business Intelligence Manager",
      company: "Industrias HACEB",
      description: "Reengineering market frameworks from production to consumer-centric."
    }
  ]

  return (
    <section id="experience" className="relative py-20 md:py-24 lg:py-32">
      {/* Background with subtle pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-slate-100">
        <div className="absolute inset-0 opacity-[0.02]">
          <div className="grid grid-cols-4 gap-4 h-full">
            {Array.from({ length: 16 }).map((_, i) => (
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
            <span>04</span>
            <div className="w-8 h-px bg-gradient-to-l from-orange-500 to-transparent" />
          </motion.div>
          
          <motion.h2
            className="text-5xl md:text-6xl lg:text-7xl font-light leading-tight tracking-tight text-slate-900 mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Professional Journey
          </motion.h2>
          
          <motion.p 
            className="text-xl md:text-2xl font-light leading-relaxed text-slate-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Some of the hats I have worn over more than 20 years of non-stop continuous upscaling, reinventing, evolving, and reimagining business, brands, and teams.
          </motion.p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <div className="flex items-start gap-6">
                  {/* Timeline Dot */}
                  <div className="flex-shrink-0 w-4 h-4 bg-orange-500 rounded-full mt-2" />
                  
                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                      <h3 className="text-xl font-semibold text-slate-900">{exp.role}</h3>
                      <span className="text-sm font-medium text-orange-500">{exp.years}</span>
                    </div>
                    <p className="text-lg font-medium text-slate-600 mb-3">{exp.company}</p>
                    <p className="text-slate-600 leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}