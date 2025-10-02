import Image from 'next/image'
import Link from 'next/link'
import BackgroundSystem from './BackgroundSystem'
import { DESIGN_SYSTEM } from '../lib/design-system'
import { FONT_SIZES, FONT_WEIGHTS, LINE_HEIGHTS, LETTER_SPACING, SPACING } from '../lib/design-constants'

export default function Projects() {
  return (
    <section id="projects" className="relative">
      <BackgroundSystem variant="accent" overlay="gradient" className={SPACING.section.padding}>
        <div className={`${SPACING.container.maxWidth} ${SPACING.container.margin} ${SPACING.container.padding}`}>
        {/* Section Header */}
          <div className="mb-16 md:mb-20 text-center">
            <div className="inline-flex items-center gap-6 text-sm font-light tracking-widest uppercase text-muted-foreground/80 mb-8">
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent"></div>
              <span className="px-4 py-1 border border-orange-500/20 rounded-full bg-orange-500/5">02</span>
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent"></div>
            </div>
            <h2 className={`font-serif ${FONT_WEIGHTS.extralight} text-center ${LETTER_SPACING.custom.heading} mb-6 text-foreground ${FONT_SIZES['7xl']}`}>
            Projects
          </h2>
            <p className={`${FONT_SIZES.xl} ${FONT_WEIGHTS.light} ${LINE_HEIGHTS.relaxed} max-w-3xl mx-auto text-muted-foreground/90`}>
              A selection of strategic consulting projects across various industries.
          </p>
        </div>

          {/* Projects Grid */}
          <div className="relative">
            <div className="grid gap-8 md:gap-10 lg:gap-12">
              {/* Project 1 - Kayanee */}
              <div className="relative py-20 md:py-24 lg:py-32">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
                  <div className="grid lg:grid-cols-12 items-start gap-8 lg:gap-12">
            {/* Project Image */}
                    <div className="lg:col-span-7 order-2 lg:order-1">
                      <Link href="/projects/kayanee" className="block">
                        <div className="relative glass-morphism border border-border/50 rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl cursor-pointer select-none hover:border-border/80 group overflow-hidden p-8 md:p-10 lg:p-12 hover:scale-[1.02]">
                          <div className="relative z-10">
                            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src="/kayanee-hero.png"
                                alt="Project Kayanee"
                                fill
                                className="object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-105"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-foreground/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            </div>
                            <div className="absolute -top-3 -right-3 w-12 h-12 bg-foreground text-background rounded-2xl flex items-center justify-center shadow-xl">
                              <span className="text-sm font-medium tracking-wider">01</span>
                            </div>
                          </div>
                        </div>
                      </Link>
            </div>

            {/* Project Details */}
                    <div className="lg:col-span-5 order-1 lg:order-2 space-y-8">
                      <div className="space-y-6">
              <div>
                          <h2 className="text-6xl font-display font-extralight leading-[0.95] tracking-[-0.025em] text-foreground">
                  Project Kayanee
                          </h2>
                          <div className="w-16 h-px bg-gradient-to-r from-foreground/30 to-transparent mt-4"></div>
                        </div>
                        <p className="text-2xl font-body font-extralight text-foreground/85 leading-relaxed tracking-wide max-w-lg">
                          The First-of-Its-Kind Collective Saudi Wellness Experience Platform
                        </p>
                        <div className="flex items-center space-x-6 pt-2">
                          <span className="text-sm font-body font-light uppercase tracking-widest text-foreground/60">2022</span>
                          <div className="w-1 h-1 rounded-full bg-foreground/30"></div>
                          <span className="text-sm font-body font-light tracking-wide text-foreground/70">Kayanee, a PIF Company</span>
                        </div>
                      </div>

                      {/* Expertise Tags */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-body font-medium text-foreground/70 tracking-widest uppercase">
                          Expertise Applied
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {['Experience Design', 'Service Design', 'Product Strategy'].map((tag, index) => (
                            <span
                              key={index}
                              className="px-4 py-2 bg-foreground/5 border border-foreground/10 rounded-full text-sm font-body font-light text-foreground/80 tracking-wide hover:bg-foreground/8 hover:border-foreground/20 transition-all cursor-default"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Project Essence */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-body font-medium text-foreground/70 tracking-widest uppercase">
                          Project Essence
                </h3>
                        <p className="text-foreground/80 leading-relaxed font-body">
                          For centuries, wellness has been a deeply personal journey—rooted in culture, tradition, and individual aspirations. In Saudi Arabia, a new chapter is being written. Kayanee is more than just a wellness brand; it's a movement, a vision, and a revolution in how women experience health, self-care, and empowerment.
                </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project 2 - Guest Support Platform */}
              <div className="relative py-20 md:py-24 lg:py-32">
                <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
                  <div className="grid lg:grid-cols-12 items-start gap-8 lg:gap-12">
                    {/* Project Details */}
                    <div className="lg:col-span-5 order-1 space-y-8">
                      <div className="space-y-6">
                        <div>
                          <h2 className="text-6xl font-display font-extralight leading-[0.95] tracking-[-0.025em] text-foreground">
                            PoC: Guest Support Platform Approach
                          </h2>
                          <div className="w-16 h-px bg-gradient-to-r from-foreground/30 to-transparent mt-4"></div>
                        </div>
                        <p className="text-2xl font-body font-extralight text-foreground/85 leading-relaxed tracking-wide max-w-lg">
                          Crafting a seamless digital experience for a multi-venue entertainment ecosystem in Saudi Arabia
                        </p>
                        <div className="flex items-center space-x-6 pt-2">
                          <span className="text-sm font-body font-light uppercase tracking-widest text-foreground/60">2025</span>
                          <div className="w-1 h-1 rounded-full bg-foreground/30"></div>
                          <span className="text-sm font-body font-light tracking-wide text-foreground/70">Flagship Entertainment Destination, KSA</span>
                        </div>
                      </div>

                      {/* Expertise Tags */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-body font-medium text-foreground/70 tracking-widest uppercase">
                          Expertise Applied
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {['Customer Experience Planning', 'Product Strategy', 'Service Design', 'System Architecture', 'UX Research', 'Prototyping'].map((tag, index) => (
                            <span
                              key={index}
                              className="px-4 py-2 bg-foreground/5 border border-foreground/10 rounded-full text-sm font-body font-light text-foreground/80 tracking-wide hover:bg-foreground/8 hover:border-foreground/20 transition-all cursor-default"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Project Essence */}
              <div className="space-y-4">
                        <h3 className="text-sm font-body font-medium text-foreground/70 tracking-widest uppercase">
                          Project Essence
                        </h3>
                        <p className="text-foreground/80 leading-relaxed font-body">
                          Saudi Arabia's flagship entertainment destination required comprehensive guest support systems navigating uncharted territory in a landmark entertainment project. Theme parks, water attractions, sports facilities, and retail centers operated through unified digital infrastructure.
                        </p>
                      </div>
                    </div>

                    {/* Project Image */}
                    <div className="lg:col-span-7 order-2">
                      <Link href="/projects/guest-support-platform" className="block">
                        <div className="relative glass-morphism border border-border/50 rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl cursor-pointer select-none hover:border-border/80 group overflow-hidden p-8 md:p-10 lg:p-12 hover:scale-[1.02]">
                          <div className="relative z-10">
                            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                              <Image
                                src="/qiddiya-project-card.png"
                                alt="Guest Support Platform"
                                fill
                                className="object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-105"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-foreground/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            </div>
                            <div className="absolute -top-3 -right-3 w-12 h-12 bg-foreground text-background rounded-2xl flex items-center justify-center shadow-xl">
                              <span className="text-sm font-medium tracking-wider">02</span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project 3 - Augoor */}
              <div className="relative py-20 md:py-24 lg:py-32">
                <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
                  <div className="grid lg:grid-cols-12 items-start gap-8 lg:gap-12">
                    {/* Project Image */}
                    <div className="lg:col-span-7 order-2 lg:order-1">
                      <Link href="/projects/augoor" className="block">
                        <div className="relative glass-morphism border border-border/50 rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl cursor-pointer select-none hover:border-border/80 group overflow-hidden p-8 md:p-10 lg:p-12 hover:scale-[1.02]">
                          <div className="relative z-10">
                            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                              <Image
                                src="/augoor-hero.png"
                                alt="Project Augoor"
                                fill
                                className="object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-105"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-foreground/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            </div>
                            <div className="absolute -top-3 -right-3 w-12 h-12 bg-foreground text-background rounded-2xl flex items-center justify-center shadow-xl">
                              <span className="text-sm font-medium tracking-wider">03</span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>

                    {/* Project Details */}
                    <div className="lg:col-span-5 order-1 lg:order-2 space-y-8">
                      <div className="space-y-6">
                        <div>
                          <h2 className="text-6xl font-display font-extralight leading-[0.95] tracking-[-0.025em] text-foreground">
                            Project Augoor
                          </h2>
                          <div className="w-16 h-px bg-gradient-to-r from-foreground/30 to-transparent mt-4"></div>
                        </div>
                        <p className="text-2xl font-body font-extralight text-foreground/85 leading-relaxed tracking-wide max-w-lg">
                          Transforming static code into dynamic knowledge
                        </p>
                        <div className="flex items-center space-x-6 pt-2">
                          <span className="text-sm font-body font-light uppercase tracking-widest text-foreground/60">2020</span>
                          <div className="w-1 h-1 rounded-full bg-foreground/30"></div>
                          <span className="text-sm font-body font-light tracking-wide text-foreground/70">Globant X</span>
                        </div>
                </div>
                
                      {/* Expertise Tags */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-body font-medium text-foreground/70 tracking-widest uppercase">
                          Expertise Applied
                        </h3>
                  <div className="flex flex-wrap gap-2">
                          {['Service Design', 'User Research', 'Product Strategy'].map((tag, index) => (
                      <span 
                        key={index}
                              className="px-4 py-2 bg-foreground/5 border border-foreground/10 rounded-full text-sm font-body font-light text-foreground/80 tracking-wide hover:bg-foreground/8 hover:border-foreground/20 transition-all cursor-default"
                      >
                              {tag}
                      </span>
                    ))}
                  </div>
                </div>

                      {/* Project Essence */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-body font-medium text-foreground/70 tracking-widest uppercase">
                          Project Essence
                        </h3>
                        <p className="text-foreground/80 leading-relaxed font-body">
                          In the ever-evolving landscape of software development, navigating and understanding vast, complex codebases is one of the most significant challenges developers face. Augoor was developed within Globant X—a pioneering incubator creating AI-driven products for digital acceleration.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project 4 - CHiME Care J&J */}
              <div className="relative py-20 md:py-24 lg:py-32">
                <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
                  <div className="grid lg:grid-cols-12 items-start gap-8 lg:gap-12">
                    {/* Project Details */}
                    <div className="lg:col-span-5 order-1 space-y-8">
                      <div className="space-y-6">
                        <div>
                          <h2 className="text-6xl font-display font-extralight leading-[0.95] tracking-[-0.025em] text-foreground">
                            CHiME Care J&J
                          </h2>
                          <div className="w-16 h-px bg-gradient-to-r from-foreground/30 to-transparent mt-4"></div>
                        </div>
                        <p className="text-2xl font-body font-extralight text-foreground/85 leading-relaxed tracking-wide max-w-lg">
                          Elevating Ophthalmic Practices with Experience-Driven Innovation
                        </p>
                        <div className="flex items-center space-x-6 pt-2">
                          <span className="text-sm font-body font-light uppercase tracking-widest text-foreground/60">2022</span>
                          <div className="w-1 h-1 rounded-full bg-foreground/30"></div>
                          <span className="text-sm font-body font-light tracking-wide text-foreground/70">Johnson & Johnson Surgical Vision</span>
                        </div>
                      </div>

                      {/* Expertise Tags */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-body font-medium text-foreground/70 tracking-widest uppercase">
                          Expertise Applied
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {['Design Ops', 'Product Direction', 'Service Design'].map((tag, index) => (
                            <span
                              key={index}
                              className="px-4 py-2 bg-foreground/5 border border-foreground/10 rounded-full text-sm font-body font-light text-foreground/80 tracking-wide hover:bg-foreground/8 hover:border-foreground/20 transition-all cursor-default"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Project Essence */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-body font-medium text-foreground/70 tracking-widest uppercase">
                          Project Essence
                        </h3>
                        <p className="text-foreground/80 leading-relaxed font-body">
                          For optometrists and surgeons, precision is essential—every decision and data point affects patient vision outcomes. CHiME Care was envisioned as more than just a digital tool; it is an intelligent support system that guides practitioners through complex surgical workflows.
                        </p>
                      </div>
                    </div>

                    {/* Project Image */}
                    <div className="lg:col-span-7 order-2">
                      <Link href="/projects/chime-care" className="block">
                        <div className="relative glass-morphism border border-border/50 rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl cursor-pointer select-none hover:border-border/80 group overflow-hidden p-8 md:p-10 lg:p-12 hover:scale-[1.02]">
                          <div className="relative z-10">
                            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                              <Image
                                src="/chime-care-hero.png"
                                alt="CHiME Care J&J"
                                fill
                                className="object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-105"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-foreground/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            </div>
                            <div className="absolute -top-3 -right-3 w-12 h-12 bg-foreground text-background rounded-2xl flex items-center justify-center shadow-xl">
                              <span className="text-sm font-medium tracking-wider">04</span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project 5 - Nomade Tulum */}
              <div className="relative py-20 md:py-24 lg:py-32">
                <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
                  <div className="grid lg:grid-cols-12 items-start gap-8 lg:gap-12">
                    {/* Project Image */}
                    <div className="lg:col-span-7 order-2 lg:order-1">
                      <Link href="/projects/nomade-tulum" className="block">
                        <div className="relative glass-morphism border border-border/50 rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl cursor-pointer select-none hover:border-border/80 group overflow-hidden p-8 md:p-10 lg:p-12 hover:scale-[1.02]">
                          <div className="relative z-10">
                            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                              <Image
                                src="/nomade-tulum-hero.png"
                                alt="Nomade Tulum"
                                fill
                                className="object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-105"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-foreground/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            </div>
                            <div className="absolute -top-3 -right-3 w-12 h-12 bg-foreground text-background rounded-2xl flex items-center justify-center shadow-xl">
                              <span className="text-sm font-medium tracking-wider">05</span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>

                    {/* Project Details */}
                    <div className="lg:col-span-5 order-1 lg:order-2 space-y-8">
                      <div className="space-y-6">
                        <div>
                          <h2 className="text-6xl font-display font-extralight leading-[0.95] tracking-[-0.025em] text-foreground">
                            Nomade Tulum
                          </h2>
                          <div className="w-16 h-px bg-gradient-to-r from-foreground/30 to-transparent mt-4"></div>
                        </div>
                        <p className="text-2xl font-body font-extralight text-foreground/85 leading-relaxed tracking-wide max-w-lg">
                          Digital Transformation in Luxury Hospitality
                        </p>
                        <div className="flex items-center space-x-6 pt-2">
                          <span className="text-sm font-body font-light uppercase tracking-widest text-foreground/60">2021</span>
                          <div className="w-1 h-1 rounded-full bg-foreground/30"></div>
                          <span className="text-sm font-body font-light tracking-wide text-foreground/70">Nomade Group</span>
                        </div>
                      </div>

                      {/* Expertise Tags */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-body font-medium text-foreground/70 tracking-widest uppercase">
                          Expertise Applied
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {['Experience Design', 'Service Design', 'Digital Transformation'].map((tag, index) => (
                            <span
                              key={index}
                              className="px-4 py-2 bg-foreground/5 border border-foreground/10 rounded-full text-sm font-body font-light text-foreground/80 tracking-wide hover:bg-foreground/8 hover:border-foreground/20 transition-all cursor-default"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Project Essence */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-body font-medium text-foreground/70 tracking-widest uppercase">
                          Project Essence
                        </h3>
                        <p className="text-foreground/80 leading-relaxed font-body">
                          Riviera Maya's Nomade Hotels are sanctuaries that blend luxury with nature, evolving alongside rising guest expectations. The challenge was clear: how to preserve a deeply personal, ritualistic, and human-centred approach while seamlessly integrating digital efficiencies.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project 6 - Danone */}
              <div className="relative py-20 md:py-24 lg:py-32">
                <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
                  <div className="grid lg:grid-cols-12 items-start gap-8 lg:gap-12">
                    {/* Project Details */}
                    <div className="lg:col-span-5 order-1 space-y-8">
                      <div className="space-y-6">
                        <div>
                          <h2 className="text-6xl font-display font-extralight leading-[0.95] tracking-[-0.025em] text-foreground">
                            Danone Digital Transformation
                          </h2>
                          <div className="w-16 h-px bg-gradient-to-r from-foreground/30 to-transparent mt-4"></div>
                        </div>
                        <p className="text-2xl font-body font-extralight text-foreground/85 leading-relaxed tracking-wide max-w-lg">
                          Driving Digital Transformation in Pricing Strategy
                        </p>
                        <div className="flex items-center space-x-6 pt-2">
                          <span className="text-sm font-body font-light uppercase tracking-widest text-foreground/60">2021</span>
                          <div className="w-1 h-1 rounded-full bg-foreground/30"></div>
                          <span className="text-sm font-body font-light tracking-wide text-foreground/70">Danone</span>
                        </div>
                      </div>

                      {/* Expertise Tags */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-body font-medium text-foreground/70 tracking-widest uppercase">
                          Expertise Applied
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {['Digital Transformation', 'Service Design', 'Product Strategy'].map((tag, index) => (
                            <span
                              key={index}
                              className="px-4 py-2 bg-foreground/5 border border-foreground/10 rounded-full text-sm font-body font-light text-foreground/80 tracking-wide hover:bg-foreground/8 hover:border-foreground/20 transition-all cursor-default"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Project Essence */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-body font-medium text-foreground/70 tracking-widest uppercase">
                          Project Essence
                        </h3>
                        <p className="text-foreground/80 leading-relaxed font-body">
                          In food and beverage, pricing decisions must be intelligent and adaptive against rapidly shifting market dynamics. Danone needed to transition from a reactive, inflationary pricing approach to predictive models aligned with erratic market behaviour.
                        </p>
                      </div>
                    </div>

                    {/* Project Image */}
                    <div className="lg:col-span-7 order-2">
                      <Link href="/projects/danone" className="block">
                        <div className="relative glass-morphism border border-border/50 rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl cursor-pointer select-none hover:border-border/80 group overflow-hidden p-8 md:p-10 lg:p-12 hover:scale-[1.02]">
                          <div className="relative z-10">
                            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                              <Image
                                src="/danone-hero.png"
                                alt="Danone Digital Transformation"
                                fill
                                className="object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-105"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-foreground/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            </div>
                            <div className="absolute -top-3 -right-3 w-12 h-12 bg-foreground text-background rounded-2xl flex items-center justify-center shadow-xl">
                              <span className="text-sm font-medium tracking-wider">06</span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project 7 - Parques Reunidos */}
              <div className="relative py-20 md:py-24 lg:py-32">
                <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
                  <div className="grid lg:grid-cols-12 items-start gap-8 lg:gap-12">
                    {/* Project Image */}
                    <div className="lg:col-span-7 order-2 lg:order-1">
                      <Link href="/projects/parques-reunidos" className="block">
                        <div className="relative glass-morphism border border-border/50 rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl cursor-pointer select-none hover:border-border/80 group overflow-hidden p-8 md:p-10 lg:p-12 hover:scale-[1.02]">
                          <div className="relative z-10">
                            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                              <Image
                                src="/parques-reunidos-hero.png"
                                alt="Parques Reunidos"
                                fill
                                className="object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-105"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-foreground/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            </div>
                            <div className="absolute -top-3 -right-3 w-12 h-12 bg-foreground text-background rounded-2xl flex items-center justify-center shadow-xl">
                              <span className="text-sm font-medium tracking-wider">07</span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>

                    {/* Project Details */}
                    <div className="lg:col-span-5 order-1 lg:order-2 space-y-8">
                      <div className="space-y-6">
                        <div>
                          <h2 className="text-6xl font-display font-extralight leading-[0.95] tracking-[-0.025em] text-foreground">
                            Parques Reunidos
                          </h2>
                          <div className="w-16 h-px bg-gradient-to-r from-foreground/30 to-transparent mt-4"></div>
                        </div>
                        <p className="text-2xl font-body font-extralight text-foreground/85 leading-relaxed tracking-wide max-w-lg">
                          Catalog Harmonisation
                        </p>
                        <div className="flex items-center space-x-6 pt-2">
                          <span className="text-sm font-body font-light uppercase tracking-widest text-foreground/60">2023</span>
                          <div className="w-1 h-1 rounded-full bg-foreground/30"></div>
                          <span className="text-sm font-body font-light tracking-wide text-foreground/70">Parques Reunidos</span>
                        </div>
                      </div>

                      {/* Expertise Tags */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-body font-medium text-foreground/70 tracking-widest uppercase">
                          Expertise Applied
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {['Experience Design', 'Service Design', 'Digital Transformation'].map((tag, index) => (
                            <span
                              key={index}
                              className="px-4 py-2 bg-foreground/5 border border-foreground/10 rounded-full text-sm font-body font-light text-foreground/80 tracking-wide hover:bg-foreground/8 hover:border-foreground/20 transition-all cursor-default"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Project Essence */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-body font-medium text-foreground/70 tracking-widest uppercase">
                          Project Essence
                        </h3>
                        <p className="text-foreground/80 leading-relaxed font-body">
                          Parques Reunidos is a global leisure leader operating seventy diverse entertainment venues spanning three continents and multiple experience categories. Portfolio diversity created operational complexity—particularly across six sales channels and seven distinct product categories.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </BackgroundSystem>
    </section>
  )
}