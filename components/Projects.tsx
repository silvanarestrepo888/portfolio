'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { getAllProjects } from '../lib/projects'

const FILTERS = [
  { label: 'ALL WORK', value: null },
  { label: 'EXPERIENCE DESIGN', value: 'Experience Design' },
  { label: 'PRODUCT STRATEGY', value: 'Product Strategy' },
  { label: 'SERVICE DESIGN', value: 'Service Design' },
  { label: 'USER RESEARCH', value: 'User Research' },
  { label: 'DESIGN OPS', value: 'Design Ops' },
] as const

type FilterValue = typeof FILTERS[number]['value']

const allProjects = getAllProjects()

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>(null)

  const filtered = activeFilter
    ? allProjects.filter((p) =>
        p.services.some((s) => s.toLowerCase().includes(activeFilter.toLowerCase()))
      )
    : allProjects

  return (
    <section id="projects" className="relative">
      {/* Dark header with filters */}
      <div className="relative bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 py-20 md:py-24 lg:py-28">
        <div className="absolute inset-0 opacity-[0.04]">
          <div className="grid grid-cols-8 gap-6 h-full">
            {Array.from({ length: 64 }).map((_, i) => (
              <div key={i} className="bg-white rounded-sm" />
            ))}
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
          {/* Section label */}
          <div className="inline-flex items-center gap-4 text-sm font-medium tracking-[0.2em] uppercase text-neutral-400 mb-8">
            <div className="w-8 h-px bg-gradient-to-r from-orange-500 to-transparent" />
            <span>03</span>
            <div className="w-8 h-px bg-gradient-to-l from-orange-500 to-transparent" />
          </div>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-white mb-6">
            Projects
          </h2>

          <p className="text-xl font-light leading-relaxed text-neutral-300 max-w-3xl mb-12">
            A curated selection of projects that demonstrate my expertise in experience design,
            digital transformation, and business innovation across diverse industries and global
            markets.
          </p>

          {/* Filter buttons */}
          <div className="flex flex-wrap gap-3">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.value
              return (
                <button
                  key={filter.label}
                  onClick={() => setActiveFilter(filter.value)}
                  className={`px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase rounded-lg border transition-all duration-300 ${
                    isActive
                      ? 'bg-orange-500 border-orange-500 text-white shadow-lg shadow-orange-500/20'
                      : 'bg-transparent border-neutral-600 text-neutral-300 hover:border-orange-500 hover:text-orange-400'
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Project cards grid */}
      <div className="bg-gradient-to-br from-slate-100 via-white to-slate-50 py-16 md:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-neutral-400 text-lg font-light">
              No projects match this filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {filtered.map((project, index) => (
                <div
                  key={project.slug}
                  className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-700 overflow-hidden border border-neutral-200/50 hover:-translate-y-2 hover:scale-[1.02]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={project.heroImage}
                      alt={project.title}
                      fill
                      className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700" />

                    {/* Project number badge */}
                    <div className="absolute top-6 right-6 w-12 h-12 bg-orange-500 text-white rounded-2xl flex items-center justify-center text-lg font-semibold shadow-lg">
                      {String(index + 1).padStart(2, '0')}
                    </div>

                    {/* Hover overlay */}
                    <div className="absolute inset-0 flex items-end p-8 opacity-0 group-hover:opacity-100 transition-all duration-700">
                      <div className="text-white">
                        <p className="text-sm font-medium text-white/90 mb-2">
                          {project.year} · {project.client}
                        </p>
                        <p className="text-lg font-semibold">{project.subtitle}</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-8">
                    <div className="mb-4">
                      <h3 className="text-2xl font-semibold text-neutral-900 mb-2 group-hover:text-orange-700 transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-sm font-medium text-orange-700 uppercase tracking-[0.1em] mb-3">
                        {project.industry}
                      </p>
                    </div>

                    <p className="text-neutral-600 leading-relaxed mb-6 text-lg line-clamp-3">
                      {project.context.split('\n\n')[0]}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.services.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-neutral-100 text-neutral-700 text-sm font-medium rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/projects/${project.slug}`}
                      className="group/link inline-flex items-center text-orange-700 font-semibold hover:text-orange-800 transition-all duration-300"
                    >
                      <span className="group-hover/link:translate-x-1 transition-transform duration-300">
                        View Case Study
                      </span>
                      <svg
                        className="w-5 h-5 ml-2 group-hover/link:translate-x-1 transition-transform duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
