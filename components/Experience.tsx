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
    <section id="experience" className="relative">
      <BackgroundSystem variant="secondary" overlay="light" className="py-20 md:py-24 lg:py-32">
        <div className="max-w-6xl mx-auto px-8 sm:px-12 md:px-16 lg:px-24 xl:px-32">
          {/* Section Header */}
          <div className="mb-16 md:mb-20 text-center">
            <div className="inline-flex items-center gap-6 text-sm font-light tracking-[0.3em] uppercase text-muted-foreground/80 mb-8">
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent"></div>
              <span className="px-4 py-1 border border-orange-500/20 rounded-full bg-orange-500/5">03</span>
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent"></div>
            </div>
            <h2 className="font-serif font-extralight text-center tracking-[-0.03em] mb-6 text-foreground text-5xl md:text-6xl lg:text-7xl">
              Professional Journey
            </h2>
            <p className="text-xl font-light leading-relaxed max-w-3xl mx-auto text-muted-foreground/90">
              Some of the hats I have worn over more than 20 years of non-stop continuous upscaling, reinventing, evolving, and reimagining business, brands, and teams.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            <div className="relative">
              {/* Central Timeline Line */}
              <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border to-transparent transform -translate-x-1/2"></div>
              
              {/* Experience Items */}
              <div className="space-y-2">
                {experiences.map((exp, index) => (
                  <div key={index} className={`relative ${index % 2 === 0 ? 'md:pr-[50%]' : 'md:pl-[50%] md:text-right'}`}>
                    <div className="relative p-6 rounded-2xl transition-all duration-300 bg-transparent hover:bg-muted/20">
                      <span className="inline-block text-xs font-semibold tracking-wider text-primary uppercase mb-3">
                        {exp.years}
                      </span>
                      <h3 className="text-xl font-semibold text-foreground mb-1">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-muted-foreground mb-3">
                        {exp.company}
                      </p>
                      <p className="text-sm leading-relaxed text-foreground/80 overflow-hidden" style={{ opacity: 0, height: 0 }}>
                        {exp.description}
                      </p>
                      
                      {/* Timeline Dot */}
                      <div className={`absolute top-8 ${index % 2 === 0 ? 'right-0 md:-right-[1px]' : 'left-0 md:-left-[1px]'} transform translate-x-1/2`}>
                        <div className="w-3 h-3 rounded-full transition-all duration-300 bg-orange-500"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </BackgroundSystem>
    </section>
  )
}