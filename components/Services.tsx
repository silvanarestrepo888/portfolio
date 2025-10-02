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
    <section id="services" className="relative">
      <BackgroundSystem variant="primary" overlay="medium" className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative">
        {/* Section Header */}
        <div className="mb-16 md:mb-20 text-center">
          <div className="inline-flex items-center gap-6 text-sm font-light tracking-[0.3em] uppercase text-muted-foreground/80 mb-8">
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent"></div>
            <span className="px-4 py-1 border border-orange-500/20 rounded-full bg-orange-500/5">04</span>
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent"></div>
          </div>
          <h2 className="font-serif font-extralight text-center tracking-[-0.03em] mb-6 text-foreground text-5xl md:text-6xl lg:text-7xl">
            Services
          </h2>
          <p className="text-xl font-light leading-relaxed max-w-3xl mx-auto text-muted-foreground/90">
            Strategic consulting services designed to accelerate innovation and drive meaningful business transformation.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {services.map((service, index) => (
            <div key={index} className="group">
              <div className="bg-background/80 backdrop-blur-sm border border-border/50 rounded-2xl p-8 lg:p-10 shadow-lg hover:shadow-xl transition-all duration-300 hover:border-border/80 hover:scale-[1.02] h-full">
                {/* Service Header */}
                <div className="mb-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 bg-orange-500/10 border border-orange-500/20 rounded-xl flex items-center justify-center">
                      {index === 0 && <Target className="w-5 h-5 text-orange-500" />}
                      {index === 1 && <Users className="w-5 h-5 text-orange-500" />}
                      {index === 2 && <Lightbulb className="w-5 h-5 text-orange-500" />}
                      {index === 3 && <BarChart3 className="w-5 h-5 text-orange-500" />}
                    </div>
                    <div className="w-16 h-px bg-gradient-to-r from-orange-500/30 to-transparent"></div>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-serif font-light text-foreground mb-4 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                </div>

                {/* Service Description */}
                <p className="text-foreground/80 leading-relaxed mb-8">
                  {service.description}
                </p>

                {/* Service Features */}
                <div className="space-y-3">
                  <h4 className="text-sm font-medium text-foreground/70 tracking-[0.1em] uppercase">
                    Key Capabilities
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-orange-500/60"></div>
                        <span className="text-sm text-foreground/70 font-light">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center">
          <div className="bg-background/80 backdrop-blur-sm border border-border/50 rounded-2xl p-12 lg:p-16 shadow-lg">
            <h3 className="text-3xl md:text-4xl font-serif font-light text-foreground mb-6">
              Ready to Transform Your Vision?
            </h3>
            <p className="text-lg text-foreground/80 leading-relaxed max-w-2xl mx-auto mb-8">
              Let's collaborate to design experiences that resonate with your users and drive sustainable business growth.
            </p>
            <a 
              href="#footer" 
              className="inline-flex items-center justify-center px-8 py-4 bg-orange-500 text-white font-medium rounded-xl transition-all duration-200 hover:bg-orange-600 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Start a Conversation
            </a>
          </div>
        </div>
        </div>
      </BackgroundSystem>
    </section>
  )
}