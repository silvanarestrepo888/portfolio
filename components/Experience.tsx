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
      {/* Sophisticated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-50 via-white to-neutral-100">
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="grid grid-cols-8 gap-6 h-full">
            {Array.from({ length: 64 }).map((_, i) => (
              <div key={i} className="bg-neutral-900 rounded-sm" />
            ))}
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-amber-500/5" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-20 md:mb-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="inline-flex items-center gap-4 text-sm font-medium tracking-[0.2em] uppercase text-neutral-500 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="w-8 h-px bg-gradient-to-r from-primary to-transparent" />
            <span>04</span>
            <div className="w-8 h-px bg-gradient-to-l from-primary to-transparent" />
          </motion.div>
          
          <motion.h2
            className="text-5xl md:text-6xl lg:text-7xl font-light leading-tight tracking-tight text-neutral-900 mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Professional Journey
          </motion.h2>
          
          <motion.p 
            className="text-xl md:text-2xl font-light leading-relaxed text-neutral-600 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Over two decades of continuous evolution, reinventing business models, transforming brands, and building high-performing teams across industries and continents.
          </motion.p>
        </motion.div>

        {/* Sophisticated Experience Timeline */}
        <div className="max-w-5xl mx-auto">
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-700 overflow-hidden border border-neutral-200/50 hover:border-primary/20"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.0, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -8, scale: 1.01 }}
              >
                <div className="p-8 md:p-10">
                  <div className="flex items-start gap-8">
                    {/* Sophisticated Timeline Indicator */}
                    <div className="flex-shrink-0 w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                        <div>
                          <h3 className="text-2xl font-semibold text-neutral-900 mb-2 group-hover:text-primary transition-colors duration-300">
                            {exp.role}
                          </h3>
                          <p className="text-lg font-medium text-neutral-700 mb-2">{exp.company}</p>
                        </div>
                        <span className="text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full">
                          {exp.years}
                        </span>
                      </div>
                      
                      <p className="text-neutral-600 leading-relaxed text-lg mb-6">
                        {exp.description}
                      </p>

                      {/* Enhanced Details Based on Role */}
                      {index === 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div className="bg-neutral-50 p-4 rounded-2xl">
                            <div className="font-semibold text-neutral-900 mb-1">Scale</div>
                            <div className="text-neutral-600">Enterprise Global</div>
                          </div>
                          <div className="bg-neutral-50 p-4 rounded-2xl">
                            <div className="font-semibold text-neutral-900 mb-1">Focus</div>
                            <div className="text-neutral-600">Digital Initiatives</div>
                          </div>
                          <div className="bg-neutral-50 p-4 rounded-2xl">
                            <div className="font-semibold text-neutral-900 mb-1">Impact</div>
                            <div className="text-neutral-600">Strategic Leadership</div>
                          </div>
                        </div>
                      )}

                      {index === 1 && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div className="bg-neutral-50 p-4 rounded-2xl">
                            <div className="font-semibold text-neutral-900 mb-1">Industries</div>
                            <div className="text-neutral-600">Healthcare, Retail, Wellness</div>
                          </div>
                          <div className="bg-neutral-50 p-4 rounded-2xl">
                            <div className="font-semibold text-neutral-900 mb-1">Approach</div>
                            <div className="text-neutral-600">Physical-Digital Systems</div>
                          </div>
                          <div className="bg-neutral-50 p-4 rounded-2xl">
                            <div className="font-semibold text-neutral-900 mb-1">Methodology</div>
                            <div className="text-neutral-600">Experience Architecture</div>
                          </div>
                        </div>
                      )}

                      {index === 2 && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div className="bg-neutral-50 p-4 rounded-2xl">
                            <div className="font-semibold text-neutral-900 mb-1">Organization</div>
                            <div className="text-neutral-600">World Economic Forum</div>
                          </div>
                          <div className="bg-neutral-50 p-4 rounded-2xl">
                            <div className="font-semibold text-neutral-900 mb-1">Focus</div>
                            <div className="text-neutral-600">Technology & Governance</div>
                          </div>
                          <div className="bg-neutral-50 p-4 rounded-2xl">
                            <div className="font-semibold text-neutral-900 mb-1">Impact</div>
                            <div className="text-neutral-600">Global Frameworks</div>
                          </div>
                        </div>
                      )}

                      {index === 3 && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div className="bg-neutral-50 p-4 rounded-2xl">
                            <div className="font-semibold text-neutral-900 mb-1">Role</div>
                            <div className="text-neutral-600">Strategic Design Director</div>
                          </div>
                          <div className="bg-neutral-50 p-4 rounded-2xl">
                            <div className="font-semibold text-neutral-900 mb-1">Scope</div>
                            <div className="text-neutral-600">Regional Operations</div>
                          </div>
                          <div className="bg-neutral-50 p-4 rounded-2xl">
                            <div className="font-semibold text-neutral-900 mb-1">Focus</div>
                            <div className="text-neutral-600">Business Transformation</div>
                          </div>
                        </div>
                      )}

                      {index === 4 && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div className="bg-neutral-50 p-4 rounded-2xl">
                            <div className="font-semibold text-neutral-900 mb-1">Partnerships</div>
                            <div className="text-neutral-600">1,000+ Brands</div>
                          </div>
                          <div className="bg-neutral-50 p-4 rounded-2xl">
                            <div className="font-semibold text-neutral-900 mb-1">Industry</div>
                            <div className="text-neutral-600">Retail & Commerce</div>
                          </div>
                          <div className="bg-neutral-50 p-4 rounded-2xl">
                            <div className="font-semibold text-neutral-900 mb-1">Impact</div>
                            <div className="text-neutral-600">Destination Transformation</div>
                          </div>
                        </div>
                      )}

                      {index === 5 && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div className="bg-neutral-50 p-4 rounded-2xl">
                            <div className="font-semibold text-neutral-900 mb-1">Function</div>
                            <div className="text-neutral-600">Business Intelligence</div>
                          </div>
                          <div className="bg-neutral-50 p-4 rounded-2xl">
                            <div className="font-semibold text-neutral-900 mb-1">Transformation</div>
                            <div className="text-neutral-600">Production to Consumer</div>
                          </div>
                          <div className="bg-neutral-50 p-4 rounded-2xl">
                            <div className="font-semibold text-neutral-900 mb-1">Approach</div>
                            <div className="text-neutral-600">Market Reengineering</div>
                          </div>
                        </div>
                      )}
                    </div>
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