import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import BackgroundSystem from '@/components/BackgroundSystem'
import AnimatedSection from '@/components/animations/AnimatedSection'
import StaggeredContainer from '@/components/animations/StaggeredContainer'

interface ProjectData {
  id: string
  title: string
  subtitle: string
  year: string
  client: string
  description: string
  challenge: string
  solution: string
  impact: string
  expertise: string[]
  images: string[]
  testimonial?: {
    quote: string
    author: string
    role: string
  }
}

const projects: Record<string, ProjectData> = {
  'kayanee': {
    id: 'kayanee',
    title: 'Project Kayanee',
    subtitle: 'The First-of-Its-Kind Collective Saudi Wellness Experience Platform',
    year: '2022',
    client: 'Kayanee, a PIF Company',
    description: 'For centuries, wellness has been a deeply personal journey—rooted in culture, tradition, and individual aspirations. In Saudi Arabia, a new chapter is being written. Kayanee is more than just a wellness brand; it\'s a movement, a vision, and a revolution in how women experience health, self-care, and empowerment.',
    challenge: 'Saudi Arabia lacked a unified platform for wellness experiences, with fragmented services across different providers and no centralized way for individuals to discover, book, and track their wellness journey.',
    solution: 'Spaces were designed to intuitively recognise wellness needs, blending physical environments with AI-driven digital journeys. Crafted to be a phygital ecosystem merging behavioural science with technology to create deeply personalised transformative experiences.',
    impact: 'Kayanee redefines possibility within Saudi Arabia\'s $19 billion wellness industry through cultural-technological fusion. The e-commerce platform launch initiates a vision extending beyond digital into integrated experiences.',
    expertise: ['Experience Design', 'Service Design', 'Product Strategy'],
    images: ['/kayanee-hero.png'],
    testimonial: {
      quote: 'Amazing proposal and presentation for Kayanee and princess Reema @ KSA...you are already on the next level. Keep rocking!',
      author: 'Martin Migoya',
      role: 'CEO - Globant'
    }
  },
  'guest-support-platform': {
    id: 'guest-support-platform',
    title: 'PoC: Guest Support Platform Approach',
    subtitle: 'Crafting a seamless digital experience for a multi-venue entertainment ecosystem in Saudi Arabia',
    year: '2025',
    client: 'Flagship Entertainment Destination, KSA',
    description: 'Saudi Arabia\'s flagship entertainment destination required comprehensive guest support systems navigating uncharted territory in a landmark entertainment project. Theme parks, water attractions, sports facilities, and retail centers operated through unified digital infrastructure.',
    challenge: 'Cultural complexity demanded sophisticated solutions: Saudi families, GCC visitors, and international tourists each brought different service expectations, with every touchpoint depending entirely on digital systems without analog alternatives available.',
    solution: 'This proof of concept established validated product strategy for complex entertainment ecosystem requirements through stakeholder collaboration and technical feasibility. Provided development teams with validated integration requirements, with PRDs specifying exact connections with Digital ID and ticketing systems.',
    impact: 'Technical Foundation Established: Development teams received validated integration requirements enabling confident planning without major architectural uncertainty. Operational Readiness Framework: Workflow validation created shared understanding with achievable roadmaps reflecting real operational constraints.',
    expertise: ['Customer Experience Planning', 'Product Strategy', 'Service Design', 'System Architecture', 'UX Research', 'Prototyping'],
    images: ['/qiddiya-project-card.png'],
    testimonial: {
      quote: 'This foundational work provided our development teams with the clarity and confidence needed to build a world-class digital infrastructure for our flagship destination.',
      author: 'Project Stakeholder',
      role: 'Entertainment Destination Leadership'
    }
  },
  'augoor': {
    id: 'augoor',
    title: 'Project Augoor',
    subtitle: 'Transforming static code into dynamic knowledge',
    year: '2020',
    client: 'Globant X',
    description: 'In the ever-evolving landscape of software development, navigating and understanding vast, complex codebases is one of the most significant challenges developers face. Augoor was developed within Globant X—a pioneering incubator creating AI-driven products for digital acceleration.',
    challenge: 'Developers struggled with navigating and understanding vast, complex codebases, making it difficult to maintain, debug, and collaborate on large-scale software projects.',
    solution: 'We conducted global ethnographic research to uncover how developers search, document, and navigate complex code systems. Adaptive intelligence frameworks were architected with feedback loops that evolve through contextual developer interactions.',
    impact: 'Engineers now work with greater confidence, automating tedious tasks while focusing on creative development. Every feature is designed to feel like a natural extension of engineering workflows, not just another tool.',
    expertise: ['Service Design', 'User Research', 'Product Strategy'],
    images: ['/augoor-hero.png'],
    testimonial: {
      quote: 'Silvana has been a great team player who is proactive to help, listen the issues, put herself in other\'s shoes and think about the solutions. She is very thoughtful in providing the solution which will help keep satisfying the customers.',
      author: 'Deepika Wahi Lopez',
      role: 'Product Manager-Globant'
    }
  },
  'chime-care': {
    id: 'chime-care',
    title: 'CHiME Care J&J',
    subtitle: 'Elevating Ophthalmic Practices with Experience-Driven Innovation',
    year: '2022',
    client: 'Johnson & Johnson Surgical Vision',
    description: 'For optometrists and surgeons, precision is essential—every decision and data point affects patient vision outcomes. CHiME Care was envisioned as more than just a digital tool; it is an intelligent support system that guides practitioners through complex surgical workflows.',
    challenge: 'Optometrists and surgeons needed intelligent support systems to guide them through complex surgical workflows, with every decision and data point affecting patient vision outcomes.',
    solution: 'We researched with practicing optometrists to reveal workflow patterns and decision points critical to surgical planning. Intuitive interfaces were designed for specialised tools, including toric calculators, case reviews, and performance metrics, to enhance clinical decisions.',
    impact: 'CHiME Care transforms fragmented ophthalmic practices into connected ecosystems where intelligence amplifies surgical precision. Optometrists now benefit from a digital assistant that enhances workflow, optimises surgical planning, and provides meaningful procedural insights.',
    expertise: ['Design Ops', 'Product Direction', 'Service Design'],
    images: ['/chime-care-hero.png'],
    testimonial: {
      quote: 'Silvana is an excellent professional that has been a great plus in the "cosmic eyes" POD. Her commitment and skills are outstanding',
      author: 'Karina Paola Bailetti',
      role: 'Project Manager-Globant'
    }
  },
  'nomade-tulum': {
    id: 'nomade-tulum',
    title: 'Nomade Tulum',
    subtitle: 'Digital Transformation in Luxury Hospitality',
    year: '2021',
    client: 'Nomade Group',
    description: 'Riviera Maya\'s Nomade Hotels are sanctuaries that blend luxury with nature, evolving alongside rising guest expectations. The challenge was clear: how to preserve a deeply personal, ritualistic, and human-centred approach while seamlessly integrating digital efficiencies.',
    challenge: 'Nomade envisioned a transformation into a tech-enabled hospitality brand without losing its soul, requiring preservation of deeply personal, ritualistic, and human-centred approaches while integrating digital efficiencies.',
    solution: 'In collaboration with Globant, we crafted a guest-centric digital ecosystem integrating CRM, personalisation engines, and an intuitive e-concierge system. Service blueprinting reimagined every touchpoint—from booking to check-out—as opportunities for meaningful cultural connection.',
    impact: 'Discovery research provided insights on transforming fragmented guest touchpoints into integrated digital and physical narratives. The integrated platform eliminated operational inefficiencies while enhancing real-time decision-making across all departments.',
    expertise: ['Experience Design', 'Service Design', 'Digital Transformation'],
    images: ['/nomade-tulum-hero.png'],
    testimonial: {
      quote: 'It was a pleasure to work with Sil, I found a great professional, very collaborative, open to challenge and to make her part. Both clients we work with were very happy with her, and excellent feedaback received.',
      author: 'Gerardo Bava',
      role: 'VP Delivery-Globant'
    }
  },
  'danone': {
    id: 'danone',
    title: 'Danone Digital Transformation',
    subtitle: 'Driving Digital Transformation in Pricing Strategy',
    year: '2021',
    client: 'Danone',
    description: 'In food and beverage, pricing decisions must be intelligent and adaptive against rapidly shifting market dynamics. Danone needed to transition from a reactive, inflationary pricing approach to predictive models aligned with erratic market behaviour.',
    challenge: 'Danone needed to transition from a reactive, inflationary pricing approach to predictive models aligned with erratic market behaviour, requiring comprehensive Digital Maturity Assessment across technology, data, processes, and organisational culture.',
    solution: 'We led the maturity assessment, identifying capability gaps between Danone\'s digital ambition and its current operational reality. Critical challenges in data governance, technology automation, and cross-functional process scalability were diagnosed.',
    impact: 'The strategic roadmap established foundations for dynamic pricing capabilities leveraging predictive analytics and automation. Detailed implementation frameworks outlined pathways to overcome silos between pricing, sales, and finance teams.',
    expertise: ['Digital Transformation', 'Service Design', 'Product Strategy'],
    images: ['/danone-hero.png'],
    testimonial: {
      quote: 'Silvana is a person who shows permanent commitment to the project, always responsible and collaborating not only with regard to her tasks and objectives but also with those of the team and the project.',
      author: 'Roberto Hernán Murdocca',
      role: 'Tech Director-Globant'
    }
  },
  'parques-reunidos': {
    id: 'parques-reunidos',
    title: 'Parques Reunidos',
    subtitle: 'Catalog Harmonisation',
    year: '2023',
    client: 'Parques Reunidos',
    description: 'Parques Reunidos is a global leisure leader operating seventy diverse entertainment venues spanning three continents and multiple experience categories. Portfolio diversity created operational complexity—particularly across six sales channels and seven distinct product categories.',
    challenge: 'Fragmented systems limited consistent guest experiences and prevented implementation of enterprise-wide product strategies across seventy diverse entertainment venues spanning three continents.',
    solution: 'In collaboration with Globant, we created a unified product taxonomy to enable operational efficiency while preserving the authenticity of local venue offerings. We designed governance frameworks that balance centralised intelligence with venue-specific innovation across diverse properties.',
    impact: 'As Globant we established master catalog architecture creating a unified product language while preserving unique venue-specific narratives. Developed governance systems transforming fragmented decision processes into coordinated strategic actions across the portfolio.',
    expertise: ['Experience Design', 'Service Design', 'Digital Transformation'],
    images: ['/parques-reunidos-hero.png'],
    testimonial: {
      quote: 'We have completed the Catalog Harmonisation Project in the expected time and conditions, despite having a very complex scope, with changes along the way. We have simultaneously created spaces for new project opportunities and increase client satisfactions with a NPS of 9.',
      author: 'Diego Salcedo',
      role: 'Delivery Manager-Globant'
    }
  }
}


interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = projects[slug]
  if (!project) return { title: "Project Not Found" }
  return {
    title: project.title,
    description: project.subtitle,
    openGraph: {
      title: `${project.title} | Silvana Restrepo`,
      description: project.subtitle,
      images: project.images[0] ? [{ url: project.images[0], alt: project.title }] : [],
    },
  }
}

export default async function ProjectDetail({ params }: Props) {
  const { slug } = await params
  const project = projects[slug]

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-light mb-4">Project Not Found</h1>
          <Link href="/" className="text-primary hover:text-primary-hover">
            Return to Portfolio
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="relative">
      {/* Hero Section */}
      <BackgroundSystem variant="hero" overlay="gradient" className="min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Project Info */}
            <div className="lg:col-span-7">
              <AnimatedSection delay={0.2}>
                <div className="mb-8">
                  <div className="inline-flex items-center gap-6 text-sm font-light tracking-[0.3em] uppercase text-muted-foreground/80 mb-6">
                    <div className="w-16 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"></div>
                    <span className="px-4 py-1 border border-primary/20 rounded-full bg-primary/5">Project Detail</span>
                    <div className="w-16 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"></div>
                  </div>
                  
                  <h1 className="text-5xl md:text-6xl lg:text-7xl font-extralight leading-[0.9] tracking-[-0.03em] text-foreground mb-6">
                    {project.title}
                  </h1>
                  
                  <p className="text-xl md:text-2xl font-light text-foreground/85 leading-relaxed mb-8 max-w-2xl">
                    {project.subtitle}
                  </p>
                  
                  <div className="flex items-center space-x-8 mb-8">
                    <div>
                      <span className="text-sm font-medium text-foreground/60 tracking-wide">Year</span>
                      <p className="text-lg font-light text-foreground">{project.year}</p>
                    </div>
                    <div className="w-px h-8 bg-border"></div>
                    <div>
                      <span className="text-sm font-medium text-foreground/60 tracking-wide">Client</span>
                      <p className="text-lg font-light text-foreground">{project.client}</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>

            {/* Project Image */}
            <div className="lg:col-span-5">
              <AnimatedSection direction="right" delay={0.4}>
                <div className="relative">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                    <Image
                      src={project.images[0]}
                      alt={project.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-foreground text-background rounded-2xl flex items-center justify-center shadow-xl">
                    <span className="text-sm font-medium tracking-wider">01</span>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </BackgroundSystem>

      {/* Project Details */}
      <BackgroundSystem variant="primary" overlay="light" className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <StaggeredContainer className="space-y-16" staggerDelay={0.2}>
            {/* Overview */}
            <AnimatedSection delay={0.2}>
              <div className="grid lg:grid-cols-3 gap-12">
                <div className="lg:col-span-1">
                  <h3 className="text-sm font-medium text-foreground/70 tracking-[0.15em] uppercase mb-4">
                    Overview
                  </h3>
                </div>
                <div className="lg:col-span-2">
                  <p className="text-lg leading-relaxed text-foreground/80">
                    {project.description}
                  </p>
                </div>
              </div>
            </AnimatedSection>

            {/* Challenge & Solution */}
            <AnimatedSection delay={0.4}>
              <div className="grid lg:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-sm font-medium text-foreground/70 tracking-[0.15em] uppercase mb-4">
                    Challenge
                  </h3>
                  <p className="text-foreground/80 leading-relaxed">
                    {project.challenge}
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-foreground/70 tracking-[0.15em] uppercase mb-4">
                    Solution
                  </h3>
                  <p className="text-foreground/80 leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              </div>
            </AnimatedSection>

            {/* Impact & Expertise */}
            <AnimatedSection delay={0.6}>
              <div className="grid lg:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-sm font-medium text-foreground/70 tracking-[0.15em] uppercase mb-4">
                    Impact
                  </h3>
                  <p className="text-foreground/80 leading-relaxed">
                    {project.impact}
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-foreground/70 tracking-[0.15em] uppercase mb-4">
                    Expertise Applied
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.expertise.map((skill, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-foreground/5 border border-foreground/10 rounded-full text-sm font-light text-foreground/80 tracking-wide hover:bg-foreground/8 hover:border-foreground/20 transition-all cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Testimonial */}
            {project.testimonial && (
              <AnimatedSection delay={0.8}>
                <div className="relative px-8 py-12 bg-gradient-to-r from-primary/5 to-transparent rounded-2xl border-l-4 border-primary">
                  <blockquote className="text-xl font-light leading-relaxed text-foreground/90 italic mb-6">
                    "{project.testimonial.quote}"
                  </blockquote>
                  <div className="text-sm font-medium tracking-wider uppercase text-muted-foreground">
                    — {project.testimonial.author}, {project.testimonial.role}
                  </div>
                </div>
              </AnimatedSection>
            )}
          </StaggeredContainer>
        </div>
      </BackgroundSystem>

      {/* Navigation */}
      <BackgroundSystem variant="secondary" overlay="light" className="py-12">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex justify-between items-center">
            <Link 
              href="/" 
              className="inline-flex items-center gap-2 px-6 py-3 border border-border rounded-lg hover:bg-muted transition-all duration-200"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Portfolio
            </Link>
            
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary-hover transition-all duration-200"
            >
              Let's Work Together
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </BackgroundSystem>
    </div>
  )
}
