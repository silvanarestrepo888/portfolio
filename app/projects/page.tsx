import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Projects",
  description: "A curated selection of strategic consulting and experience design projects — from wellness platforms in Saudi Arabia to global hospitality transformation.",
  openGraph: {
    title: "Projects | Silvana Restrepo",
    description: "A curated selection of strategic consulting and experience design projects.",
  },
}


import { ArrowRight, Globe, MapPin } from "lucide-react"
import BackgroundSystem from "../../components/BackgroundSystem"
import Navigation from "../../components/Navigation"
import Footer from "../../components/Footer"

export default function ProjectsPage() {
  const projects = [
    {
      id: "kayanee",
      title: "Project Kayanee",
      subtitle: "Crafting a new brand identity and digital experience for a Saudi wellness brand",
      client: "Kayanee",
      year: "2023",
      services: ["Brand Strategy", "UX/UI Design", "Digital Product"],
      location: "Saudi Arabia",
      webpage: "https://kayanee.com",
      slug: "kayanee"
    },
    {
      id: "johnson-johnson",
      title: "Johnson & Johnson",
      subtitle: "Digital transformation and user experience optimization for healthcare solutions",
      client: "Johnson & Johnson",
      year: "2023",
      services: ["Digital Strategy", "UX Research", "Product Design"],
      location: "Global",
      webpage: "https://jnj.com",
      slug: "johnson-johnson"
    },
    {
      id: "nomade-hotels",
      title: "Nomade Hotels",
      subtitle: "Luxury hospitality brand experience and digital platform design",
      client: "Nomade Hotels",
      year: "2022",
      services: ["Brand Experience", "Digital Platform", "Service Design"],
      location: "Mexico",
      webpage: "https://nomadehotels.com",
      slug: "nomade-hotels"
    },
    {
      id: "parques-reunidos",
      title: "Parques Reunidos",
      subtitle: "Theme park digital experience and visitor journey optimization",
      client: "Parques Reunidos",
      year: "2022",
      services: ["Experience Design", "Digital Strategy", "User Research"],
      location: "Spain",
      webpage: "https://parquesreunidos.com",
      slug: "parques-reunidos"
    },
    {
      id: "globantx",
      title: "GlobantX",
      subtitle: "Innovation lab platform and digital ecosystem design",
      client: "Globant",
      year: "2021",
      services: ["Platform Design", "Innovation Strategy", "Digital Ecosystem"],
      location: "Argentina",
      webpage: "https://globantx.com",
      slug: "globantx"
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <BackgroundSystem variant="primary" overlay="light" className="py-20 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
          {/* Hero Section */}
          <div className="text-center mb-16 md:mb-20">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-extralight tracking-[-0.015em] text-foreground mb-6">
              Featured Projects
            </h1>
            <p className="text-xl font-light leading-relaxed max-w-3xl mx-auto text-muted-foreground/90">
              Explore a collection of my most significant projects, each representing a unique challenge and innovative solution.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {projects.map((project) => (
              <div key={project.id} className="group">
                <div className="bg-background/80 backdrop-blur-sm border border-border/50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:border-border/80 hover:scale-[1.02] h-full">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-serif font-semibold text-foreground mb-2">
                        {project.title}
                      </h3>
                      <p className="text-lg font-light text-muted-foreground mb-4">
                        {project.subtitle}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.services.map((service, idx) => (
                          <span
                            key={idx}
                            className="inline-block bg-white/70 border border-neutral-200 px-3 py-1 text-xs text-neutral-600 rounded-full"
                          >
                            {service}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-col space-y-2 mb-4">
                        {project.webpage && (
                          <a
                            href={project.webpage}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center text-muted-foreground hover:text-orange-500 transition-colors"
                          >
                            <Globe className="h-4 w-4 mr-2" />
                            <span className="text-sm truncate">
                              {project.webpage.replace(/^https?:\/\//, "")}
                            </span>
                          </a>
                        )}
                        {project.location && (
                          <div className="flex items-center text-muted-foreground">
                            <MapPin className="h-4 w-4 mr-2" />
                            <span className="text-sm">{project.location}</span>
                          </div>
                        )}
                      </div>

                      <div className="flex justify-between items-center pt-4 border-t border-border">
                        <div>
                          <span className="text-xs font-medium text-muted-foreground block mb-1">CLIENT</span>
                          <span className="text-sm">{project.client}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-medium text-muted-foreground block mb-1">YEAR</span>
                          <span className="text-sm">{project.year}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-orange-500 text-white hover:bg-orange-600 transition-all duration-300"
                        aria-label={`View ${project.title} case study`}
                      >
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </BackgroundSystem>

      <Footer />
    </div>
  )
}