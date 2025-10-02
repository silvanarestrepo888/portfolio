import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArrowLeft, ExternalLink } from "lucide-react"
import Link from "next/link"
import BackgroundSystem from "../../../components/BackgroundSystem"
import Navigation from "../../../components/Navigation"
import Footer from "../../../components/Footer"

interface Props {
  params: Promise<{
    slug: string
  }>
}

const projects = {
  "kayanee": {
    title: "Project Kayanee",
    subtitle: "Crafting a new brand identity and digital experience for a Saudi wellness brand",
    client: "Kayanee",
    year: "2023",
    services: ["Brand Strategy", "UX/UI Design", "Digital Product"],
    location: "Saudi Arabia",
    webpage: "https://kayanee.com",
    context: "Kayanee approached us to create a comprehensive digital experience that would position them as a premium wellness brand in the Saudi market. The challenge was to balance cultural sensitivity with modern design principles while creating an intuitive user journey.",
    scope: "Our scope included complete brand identity development, user research and persona development, information architecture, wireframing, visual design, and front-end development. We also conducted usability testing and provided ongoing optimization recommendations.",
    impact: "The new digital platform resulted in a 40% increase in user engagement and a 25% improvement in conversion rates. The brand successfully positioned itself as a premium wellness destination in the Saudi market.",
    testimonial: {
      quote: "Silvana's approach to understanding our cultural context while delivering modern design solutions was exceptional. The final product exceeded our expectations.",
      author: "Sarah Al-Rashid",
      role: "Marketing Director, Kayanee"
    }
  },
  "johnson-johnson": {
    title: "Johnson & Johnson",
    subtitle: "Digital transformation and user experience optimization for healthcare solutions",
    client: "Johnson & Johnson",
    year: "2023",
    services: ["Digital Strategy", "UX Research", "Product Design"],
    location: "Global",
    webpage: "https://jnj.com",
    context: "Johnson & Johnson needed to modernize their digital healthcare platform to better serve patients and healthcare providers. The project involved complex stakeholder management and compliance requirements.",
    scope: "Comprehensive UX research, stakeholder interviews, user journey mapping, wireframing, prototyping, and implementation of a new design system across multiple digital touchpoints.",
    impact: "Improved user satisfaction scores by 35% and reduced support tickets by 50%. The new platform successfully serves over 2 million users globally.",
    testimonial: {
      quote: "The digital transformation led by Silvana has revolutionized how we connect with our users. The results speak for themselves.",
      author: "Dr. Michael Chen",
      role: "Head of Digital Health, Johnson & Johnson"
    }
  },
  "nomade-hotels": {
    title: "Nomade Hotels",
    subtitle: "Luxury hospitality brand experience and digital platform design",
    client: "Nomade Hotels",
    year: "2022",
    services: ["Brand Experience", "Digital Platform", "Service Design"],
    location: "Mexico",
    webpage: "https://nomadehotels.com",
    context: "Nomade Hotels wanted to create a unique digital experience that reflected their luxury positioning while making it easy for guests to discover and book their properties.",
    scope: "Brand experience design, digital platform development, mobile app design, and integration with booking systems. We also developed a comprehensive design system for consistent brand expression.",
    impact: "Increased online bookings by 60% and improved guest satisfaction scores. The platform became a key differentiator in the luxury hospitality market.",
    testimonial: {
      quote: "Silvana understood our vision perfectly and delivered a digital experience that truly reflects our brand values.",
      author: "Isabella Rodriguez",
      role: "Brand Director, Nomade Hotels"
    }
  },
  "parques-reunidos": {
    title: "Parques Reunidos",
    subtitle: "Theme park digital experience and visitor journey optimization",
    client: "Parques Reunidos",
    year: "2022",
    services: ["Experience Design", "Digital Strategy", "User Research"],
    location: "Spain",
    webpage: "https://parquesreunidos.com",
    context: "Parques Reunidos needed to enhance their digital presence to improve visitor experience and increase park attendance. The challenge was creating engaging content for diverse age groups.",
    scope: "User research across different visitor segments, digital strategy development, website redesign, mobile app development, and integration with park management systems.",
    impact: "Increased park attendance by 30% and improved visitor satisfaction. The digital platform became an essential part of the visitor experience.",
    testimonial: {
      quote: "The digital transformation has made our parks more accessible and enjoyable for all visitors. Silvana's expertise was invaluable.",
      author: "Carlos Mendez",
      role: "Digital Director, Parques Reunidos"
    }
  },
  "globantx": {
    title: "GlobantX",
    subtitle: "Innovation lab platform and digital ecosystem design",
    client: "Globant",
    year: "2021",
    services: ["Platform Design", "Innovation Strategy", "Digital Ecosystem"],
    location: "Argentina",
    webpage: "https://globantx.com",
    context: "GlobantX needed a platform to showcase their innovation capabilities and connect with potential clients. The platform had to reflect their cutting-edge approach to technology.",
    scope: "Complete platform design, user experience optimization, content strategy, and integration with various Globant systems. We also developed a comprehensive design system.",
    impact: "Increased client engagement by 45% and generated 30% more qualified leads. The platform became a key tool for business development.",
    testimonial: {
      quote: "Silvana's design thinking approach helped us create a platform that truly represents our innovation capabilities.",
      author: "Ana Martinez",
      role: "Innovation Director, Globant"
    }
  }
}

async function getProjectFromParams(slug: string) {
  const project = projects[slug as keyof typeof projects]
  if (!project) notFound()
  return project
}

export async function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({
    slug: slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata | undefined> {
  const { slug } = await params
  const project = await getProjectFromParams(slug)
  if (!project) return

  return {
    title: `${project.title} | Silvana Portfolio`,
    description: project.subtitle,
    openGraph: {
      title: project.title,
      description: project.subtitle,
    },
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = await getProjectFromParams(slug)

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <BackgroundSystem variant="primary" overlay="light" className="py-20 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
          {/* Back Button */}
          <div className="mb-8">
            <Link 
              href="/projects"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-orange-500 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Projects
            </Link>
          </div>

          {/* Project Header */}
          <div className="mb-12">
            <div className="text-sm font-medium text-muted-foreground mb-4">
              {project.client} • {project.year}
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-extralight tracking-[-0.015em] text-foreground mb-6">
              {project.title}
            </h1>
            <p className="text-xl font-light leading-relaxed text-muted-foreground/90 mb-8">
              {project.subtitle}
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              {project.services.map((service, idx) => (
                <span
                  key={idx}
                  className="inline-block bg-muted px-4 py-2 text-sm text-muted-foreground rounded-full border border-border"
                >
                  {service}
                </span>
              ))}
            </div>

            {project.webpage && (
              <a
                href={project.webpage}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-border rounded-lg text-foreground hover:bg-muted transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Visit Live Site
              </a>
            )}
          </div>
        </div>
      </BackgroundSystem>

      {/* Project Content */}
      <BackgroundSystem variant="secondary" overlay="light" className="py-20 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-serif font-semibold text-foreground mb-8">Context</h2>
              <div className="space-y-6">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {project.context}
                </p>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-serif font-semibold text-foreground mb-8">Scope</h2>
              <div className="space-y-6">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {project.scope}
                </p>
              </div>
            </div>
          </div>
        </div>
      </BackgroundSystem>

      {/* Project Impact */}
      <BackgroundSystem variant="accent" overlay="light" className="py-20 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className="max-w-4xl">
            <h2 className="text-3xl font-serif font-semibold text-foreground mb-8">Impact</h2>
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                {project.impact}
              </p>
            </div>
          </div>
        </div>
      </BackgroundSystem>

      {/* Testimonial */}
      {project.testimonial && (
        <BackgroundSystem variant="primary" overlay="light" className="py-20 md:py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
            <div className="max-w-4xl mx-auto">
              <div className="bg-background/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-lg border border-border/50">
                <blockquote className="text-xl md:text-2xl font-light leading-relaxed text-foreground mb-8">
                  "{project.testimonial.quote}"
                </blockquote>
                <div className="flex items-center gap-4">
                  <div>
                    <div className="font-medium text-foreground">{project.testimonial.author}</div>
                    <div className="text-sm text-muted-foreground">{project.testimonial.role}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </BackgroundSystem>
      )}

      {/* Navigation */}
      <BackgroundSystem variant="secondary" overlay="light" className="py-20 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex justify-between items-center">
            <Link 
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 border border-border rounded-lg text-foreground hover:bg-muted transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              All Projects
            </Link>
            <Link 
              href="/#contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
            >
              Start Your Project
            </Link>
          </div>
        </div>
      </BackgroundSystem>

      <Footer />
    </div>
  )
}