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
      {/* Sophisticated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-100 via-white to-neutral-50">
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="grid grid-cols-6 gap-6 h-full">
            {Array.from({ length: 36 }).map((_, i) => (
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
            <span>05</span>
            <div className="w-8 h-px bg-gradient-to-l from-primary to-transparent" />
          </motion.div>
          
          <motion.h2
            className="text-5xl md:text-6xl lg:text-7xl font-light leading-tight tracking-tight text-neutral-900 mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Services
          </motion.h2>
          
          <motion.p 
            className="text-xl md:text-2xl font-light leading-relaxed text-neutral-600 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Strategic consulting services designed to accelerate innovation and drive meaningful business transformation through human-centered design excellence.
          </motion.p>
        </motion.div>

        {/* Sophisticated Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-700 overflow-hidden border border-neutral-200/50 hover:border-primary/20"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.0, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -12, scale: 1.02 }}
            >
              <div className="p-8 md:p-10">
                {/* Sophisticated Service Icon */}
                <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-primary/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {index === 0 && <Target className="w-8 h-8 text-primary" />}
                  {index === 1 && <Users className="w-8 h-8 text-primary" />}
                  {index === 2 && <Lightbulb className="w-8 h-8 text-primary" />}
                  {index === 3 && <BarChart3 className="w-8 h-8 text-primary" />}
                  {index === 4 && <Target className="w-8 h-8 text-primary" />}
                  {index === 5 && <BarChart3 className="w-8 h-8 text-primary" />}
                </div>
                
                {/* Service Title */}
                <h3 className="text-2xl font-semibold text-neutral-900 mb-4 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Service Description */}
                <p className="text-neutral-600 leading-relaxed text-lg mb-6">
                  {service.description}
                </p>
                
                {/* Sophisticated Service Features */}
                <div className="space-y-3 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                      <span className="text-sm font-medium text-neutral-700">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Hover CTA */}
                <motion.div 
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                >
                  <div className="flex items-center text-primary font-semibold group-hover:translate-x-2 transition-transform duration-300">
                    <span>Learn More</span>
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </motion.div>
              </div>

              {/* Hover Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* Sophisticated Call to Action */}
        <motion.div 
          className="text-center mt-16 md:mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 rounded-3xl p-8 md:p-12 border border-primary/20">
            <h3 className="text-3xl md:text-4xl font-semibold text-neutral-900 mb-4">
              Ready to Accelerate Your Innovation?
            </h3>
            <p className="text-lg text-neutral-600 mb-8 max-w-2xl mx-auto">
              Let's discuss how strategic design and innovation consulting can transform your business and drive sustainable growth.
            </p>
            <motion.a
              href="#contact"
              className="inline-flex items-center justify-center px-10 py-4 bg-primary text-white font-semibold rounded-2xl transition-all duration-500 hover:bg-primary-dark hover:shadow-xl hover:-translate-y-1"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Your Transformation
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}