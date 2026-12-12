import { useCallback, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FolderOpen } from 'lucide-react'
import { projectFilters, projects } from '../../data/projects'
import { ProjectCard } from '../projects/ProjectCard'
import { ProjectModal } from '../projects/ProjectModal'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)
  const reduceMotion = useReducedMotion()

  const closeModal = useCallback(() => setSelectedProject(null), [])

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projects
    return projects.filter((project) => project.filters.includes(activeFilter))
  }, [activeFilter])

  const featuredProject = filteredProjects.find((project) => project.featured)
  const otherProjects = filteredProjects.filter((project) => !project.featured)

  return (
    <section id="projects" className="section-pad relative">
      <div className="section-shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Selected work, built end to end."
            description="From full-stack dashboards to booking systems and data-driven tools, these projects reflect how I learn: by building something useful and seeing it through."
          />
          <Reveal delay={0.1} className="shrink-0">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3.5 py-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted">
              <FolderOpen size={13} aria-hidden="true" />
              {projects.length} projects
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="mt-9">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by technology">
            {projectFilters.map((filter) => {
              const isActive = activeFilter === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  aria-pressed={isActive}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? 'border-accent/40 bg-accent-soft text-accent shadow-[0_4px_18px_-10px_rgb(var(--accent)/0.7)]'
                      : 'border-line bg-surface/60 text-muted hover:border-accent/25 hover:text-ink'
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
        </Reveal>

        <div className="mt-7">
          <AnimatePresence mode="popLayout" initial={false}>
            {featuredProject && (
              <motion.div
                key={`featured-${activeFilter}`}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={featuredProject} onOpen={setSelectedProject} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {otherProjects.length > 0 && (
          <motion.div layout={!reduceMotion} className="mt-5 grid gap-5 md:grid-cols-2">
            <AnimatePresence mode="popLayout" initial={false}>
              {otherProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout={!reduceMotion}
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ProjectCard project={project} onOpen={setSelectedProject} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {filteredProjects.length === 0 && (
          <div className="mt-10 rounded-2xl border border-dashed border-line bg-surface/50 px-6 py-14 text-center">
            <p className="text-sm font-medium text-ink">No projects match this filter yet.</p>
            <p className="mt-1 text-sm text-muted">Try another technology or view all projects.</p>
          </div>
        )}

        <p className="mt-6 text-center text-xs leading-5 text-muted">
          Public repositories are linked where available. Live demos will be added as projects are deployed.
        </p>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal key={selectedProject.id} project={selectedProject} onClose={closeModal} />
        )}
      </AnimatePresence>
    </section>
  )
}
