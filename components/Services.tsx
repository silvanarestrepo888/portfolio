'use client'

import { motion } from 'framer-motion'
import BackgroundSystem from './BackgroundSystem'
import { Target, Users, Lightbulb, BarChart3 } from 'lucide-react'

export default function Services() {
  const services = [
    {
      title: "Accelerated Product Innovation",
      description: "Transform ideas into market-ready solutions through rapid prototyping, user validation, and strategic iteration cycles that minimize risk while maximizing impact.",
      features: ["Rapid Prototyping", "Market Validation", "User Testing", "Strategic Iteration"]
    },
    {
      title: "AI-Powered Prototyping", 
      description: "Leverage cutting-edge artificial intelligence to accelerate design processes, generate innovative solutions, and create intelligent prototypes that adapt to user behavior.",
      features: ["AI-Driven Design", "Intelligent Automation", "Adaptive Interfaces", "Predictive Analytics"]
    },
    {
      title: "Innovation Sprints",
      description: "Intensive, focused sessions designed to solve complex business challenges through collaborative ideation, rapid experimentation, and evidence-based decision making.",
      features: ["Design Thinking Workshops", "Collaborative Ideation", "Rapid Experimentation", "Solution Validation"]
    },
    {
      title: "Market Validation",
      description: "Comprehensive research and testing methodologies to validate product-market fit, understand user needs, and identify opportunities for sustainable growth.",
      features: ["User Research", "Market Analysis", "Competitive Intelligence", "Growth Strategy"]
    },
    {
      title: "Strategic Design Leadership",
      description: "Guide organizations through design transformation with executive-level strategic thinking, fostering design culture and building high-performance design teams.",
      features: ["Design Strategy", "Team Building", "Executive Consulting", "Culture Transformation"]
    },
    {
      title: "Experience Optimization",
      description: "Analyze and enhance existing user experiences through data-driven insights, behavioral analysis, and continuous improvement methodologies.",
      features: ["UX Audit", "Analytics Integration", "A/B Testing", "Performance Metrics"]
    }
  ]

  return (
    <section id="services" className="relative py-20 md:py-24 lg:py-32">
      {/* Background with subtle pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-slate-100">
        <div className="absolute inset-0 opacity-[0.02]">
          <div className="grid grid-cols-5 gap-5 h-full">
            {Array.from({ length: 25 }).map((_, i) => (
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
            <span>05</span>
            <div className="w-8 h-px bg-gradient-to-l from-orange-500 to-transparent" />
          </motion.div>
          
          <motion.h2
            className="text-5xl md:text-6xl lg:text-7xl font-light leading-tight tracking-tight text-slate-900 mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Services
          </motion.h2>
          
          <motion.p 
            className="text-xl md:text-2xl font-light leading-relaxed text-slate-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Strategic consulting services designed to accelerate innovation and drive meaningful business transformation.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="p-8">
                {/* Service Icon */}
                <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center mb-6">
                  {index === 0 && <Target className="w-6 h-6 text-orange-500" />}
                  {index === 1 && <Users className="w-6 h-6 text-orange-500" />}
                  {index === 2 && <Lightbulb className="w-6 h-6 text-orange-500" />}
                  {index === 3 && <BarChart3 className="w-6 h-6 text-orange-500" />}
                  {index === 4 && <Target className="w-6 h-6 text-orange-500" />}
                  {index === 5 && <BarChart3 className="w-6 h-6 text-orange-500" />}
                </div>
                
                {/* Service Title */}
                <h3 className="text-xl font-semibold text-slate-900 mb-4 group-hover:text-orange-500 transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Service Description */}
                <p className="text-slate-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                
                {/* Service Features */}
                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                      <span className="text-sm text-slate-500">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}