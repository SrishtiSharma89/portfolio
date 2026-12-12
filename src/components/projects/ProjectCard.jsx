import { ArrowUpRight, ExternalLink, Layers3 } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { ProjectVisual } from './ProjectVisual'

function Preview({ project, fill = false }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} preview`}
        loading="lazy"
        className={`aspect-[16/10] w-full object-cover ${fill ? 'xl:aspect-auto xl:h-full' : ''}`}
      />
    )
  }

  return (
    <ProjectVisual
      variant={project.visual}
      accent={project.accent}
      className={fill ? 'xl:aspect-auto xl:h-full' : ''}
    />
  )
}

function StatusPill({ status }) {
  const normalized = status.toLowerCase()
  const isOngoing = normalized.includes('ongoing')
  const isLatest = normalized.includes('latest')

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.65rem] font-medium ${
        isLatest
          ? 'border-accent/30 bg-accent-soft text-accent'
          : isOngoing
            ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
            : 'border-line bg-elevated/70 text-muted'
      }`}
    >
      <span
        className={`size-1.5 rounded-full ${
          isLatest ? 'bg-accent' : isOngoing ? 'bg-emerald-500' : 'bg-muted/60'
        }`}
        aria-hidden="true"
      />
      {status}
    </span>
  )
}

export function ProjectCard({ project, onOpen }) {
  const visibleTech = project.featured ? project.tech : project.tech.slice(0, 5)
  const extraTech = project.tech.length - visibleTech.length

  if (project.featured) {
    return (
      <article className="group relative overflow-hidden rounded-2xl border border-line bg-surface/85 shadow-soft transition-colors duration-300 hover:border-accent/40">
        <div className="grid xl:grid-cols-[1.02fr_0.98fr]">
          <div className="order-2 flex flex-col p-6 sm:p-8 xl:order-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 text-[0.65rem] font-semibold text-accent">
                <Layers3 size={11} aria-hidden="true" />
                Featured project
              </span>
              <StatusPill status={project.status} />
            </div>

            <p className="mt-6 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
              {project.category}
            </p>
            <h3 className="mt-2 text-2xl font-semibold leading-tight text-ink sm:text-[1.75rem]">
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-accent">{project.subtitle}</p>

            <p className="mt-4 text-sm leading-6 text-muted">{project.description}</p>

            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {project.features.slice(0, 4).map((feature) => (
                <li key={feature} className="flex gap-2 text-[0.8rem] leading-5 text-muted">
                  <span className="mt-1.5 size-1 shrink-0 rounded-full bg-accent/70" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {visibleTech.map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-line pt-5">
              <Button type="button" onClick={() => onOpen(project)} size="sm">
                View details
                <ArrowUpRight size={15} aria-hidden="true" />
              </Button>
              {project.repo && (
                <Button as="a" href={project.repo} variant="secondary" size="sm">
                  <FaGithub size={14} aria-hidden="true" />
                  Repository
                </Button>
              )}
              {project.demo && (
                <Button as="a" href={project.demo} variant="ghost" size="sm">
                  <ExternalLink size={14} aria-hidden="true" />
                  Live demo
                </Button>
              )}
            </div>
          </div>

          <div className="order-1 xl:order-2">
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="relative block h-full w-full overflow-hidden text-left xl:rounded-r-2xl"
            >
              <div aria-hidden="true" className="h-full">
                <Preview project={project} fill />
              </div>
              <span className="sr-only">View details for {project.title}</span>
              <span
                className="absolute inset-0 bg-gradient-to-t from-[#060A14]/60 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40"
                aria-hidden="true"
              />
              <span
                className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#060A14]/70 px-3 py-1.5 text-[0.68rem] font-medium text-white backdrop-blur transition-transform duration-300 group-hover:-translate-y-0.5"
                aria-hidden="true"
              >
                Open preview
                <ArrowUpRight size={12} aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/85 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-soft">
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="relative block w-full overflow-hidden text-left"
      >
        <div aria-hidden="true">
          <Preview project={project} />
        </div>
        <span className="sr-only">View details for {project.title}</span>
        <span
          className="absolute inset-0 bg-gradient-to-t from-[#060A14]/50 via-transparent to-transparent opacity-50 transition-opacity duration-300 group-hover:opacity-30"
          aria-hidden="true"
        />
        <span
          className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#060A14]/70 px-2.5 py-1 text-[0.6rem] font-medium text-white/90 backdrop-blur"
          aria-hidden="true"
        >
          <span className="size-1 rounded-full" style={{ backgroundColor: project.accent }} aria-hidden="true" />
          {project.category}
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold leading-6 text-ink">{project.title}</h3>
            <p className="mt-0.5 text-xs font-medium text-muted">{project.subtitle}</p>
          </div>
          <StatusPill status={project.status} />
        </div>

        <p className="mt-3 line-clamp-3 text-[0.82rem] leading-6 text-muted">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {visibleTech.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
          {extraTech > 0 && <Badge>+{extraTech}</Badge>}
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-4">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition-colors hover:text-accent-2"
          >
            View details
            <ArrowUpRight size={14} aria-hidden="true" />
          </button>
          <div className="flex items-center gap-1">
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${project.title} GitHub repository`}
                className="grid size-8 place-items-center rounded-lg text-muted transition-colors hover:bg-elevated hover:text-ink"
              >
                <FaGithub size={14} aria-hidden="true" />
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${project.title} live demo`}
                className="grid size-8 place-items-center rounded-lg text-muted transition-colors hover:bg-elevated hover:text-ink"
              >
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

