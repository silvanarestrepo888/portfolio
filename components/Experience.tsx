'use client'

import BackgroundSystem from './BackgroundSystem'

export default function Experience() {
  const experiences = [
    {
      years: "2023—2025",
      role: "Business Partner",
      company: "Globant",
      description: "Orchestrating enterprise-scale digital initiatives for global brands.",
      details: {
        scale: "Enterprise Global",
        focus: "Digital Initiatives", 
        impact: "Strategic Leadership"
      }
    },
    {
      years: "2020—2023", 
      role: "Experience Designer",
      company: "Globant",
      description: "Architecting physical-digital systems across healthcare, retail, and wellness.",
      details: {
        scale: "Multi-Industry",
        focus: "Experience Design",
        impact: "System Architecture"
      }
    },
    {
      years: "2019—2020",
      role: "Business Engagement Lead",
      company: "Centre for Fourth Industrial Revolution-WEF",
      description: "Developing frameworks connecting technology with governance approaches.",
      details: {
        scale: "Global Policy",
        focus: "Technology Governance",
        impact: "Framework Development"
      }
    },
    {
      years: "2018—2019",
      role: "Strategic Design Director", 
      company: "Designit a WIPRO Company",
      description: "Leading regional operations and transforming business complexity.",
      details: {
        scale: "Regional Leadership",
        focus: "Strategic Design",
        impact: "Business Transformation"
      }
    },
    {
      years: "2017—2018",
      role: "Senior Experience Designer",
      company: "Designit a WIPRO Company",
      description: "Creating human-centered solutions for complex business challenges.",
      details: {
        scale: "Multi-Client",
        focus: "Human-Centered Design",
        impact: "Solution Innovation"
      }
    },
    {
      years: "2012—2015",
      role: "Marketing Director, Real Estate",
      company: "Grupo Éxito",
      description: "Leading marketing strategy for one of Latin America's largest retail groups, driving real estate brand positioning and customer experience across Colombia.",
      details: {
        scale: "National",
        focus: "Brand & Marketing",
        impact: "Real Estate Growth"
      }
    },
    {
      years: "2008—2012",
      role: "Business Intelligence Director",
      company: "Haceb",
      description: "Directing business intelligence operations and data-driven strategy for Colombia's leading home appliance manufacturer.",
      details: {
        scale: "National",
        focus: "Business Intelligence",
        impact: "Strategic Analytics"
      }
    },
    {
      years: "2004—2008",
      role: "Senior Marketing Leader",
      company: "UNE-TIGO (EPM)",
      description: "Shaping brand and marketing strategy for one of Colombia's major telecommunications providers during a pivotal period of industry growth.",
      details: {
        scale: "National",
        focus: "Telecoms Marketing",
        impact: "Market Leadership"
      }
    }
  ]

  return (
    <section id="experience" className="relative py-20 md:py-24 lg:py-32">
      {/* Background with subtle pattern */}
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
        <div className="text-center mb-20 md:mb-24">
          <div className="inline-flex items-center gap-4 text-sm font-medium tracking-[0.2em] uppercase text-neutral-500 mb-8">
            <div className="w-8 h-px bg-gradient-to-r from-primary to-transparent" />
            <span>04</span>
            <div className="w-8 h-px bg-gradient-to-l from-primary to-transparent" />
          </div>
          
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-light leading-tight tracking-tight text-neutral-900 mb-6">
            Professional Journey
          </h2>
          
          <p className="text-xl md:text-2xl font-light leading-relaxed text-neutral-600 max-w-4xl mx-auto">
            Over two decades of continuous evolution, reinventing business models, transforming brands, and building high-performing teams across industries and continents.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="max-w-5xl mx-auto">
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <div key={index} className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-700 overflow-hidden border border-neutral-200/50 hover:border-primary/20 hover:-translate-y-2 hover:scale-[1.02]">
                <div className="p-8 md:p-10">
                  <div className="flex items-start gap-8">
                    <div className="flex-shrink-0 w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    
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
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div className="bg-neutral-50 p-4 rounded-2xl">
                          <div className="font-semibold text-neutral-900 mb-1">Scale</div>
                          <div className="text-neutral-600">{exp.details.scale}</div>
                        </div>
                        <div className="bg-neutral-50 p-4 rounded-2xl">
                          <div className="font-semibold text-neutral-900 mb-1">Focus</div>
                          <div className="text-neutral-600">{exp.details.focus}</div>
                        </div>
                        <div className="bg-neutral-50 p-4 rounded-2xl">
                          <div className="font-semibold text-neutral-900 mb-1">Impact</div>
                          <div className="text-neutral-600">{exp.details.impact}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}