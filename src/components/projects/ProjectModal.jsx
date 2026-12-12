import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Check, ExternalLink, X } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { ProjectVisual } from './ProjectVisual'

export function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 40)

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const focusable = dialogRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])',
      )

      if (!focusable || focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = originalOverflow
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [onClose])

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-[#04070E]/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduceMotion ? undefined : { opacity: 0, y: 18, scale: 0.99 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-2xl border border-line bg-bg shadow-soft sm:rounded-2xl"
      >
        <div
          className="absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-accent/80 to-transparent"
          aria-hidden="true"
        />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-3 top-3 z-20 grid size-9 place-items-center rounded-lg border border-white/15 bg-[#060A14]/70 text-white/80 backdrop-blur transition-colors hover:bg-[#060A14] hover:text-white"
        >
          <X size={16} aria-hidden="true" />
        </button>

        <div className="overflow-hidden rounded-t-2xl sm:rounded-t-2xl">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="aspect-[16/9] w-full object-cover"
            />
          ) : (
            <ProjectVisual
              variant={project.visual}
              accent={project.accent}
              className="sm:aspect-[16/8]"
            />
          )}
        </div>

        <div className="p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-accent/25 bg-accent-soft px-2.5 py-1 text-[0.65rem] font-semibold text-accent">
              {project.category}
            </span>
            <span className="rounded-full border border-line bg-elevated/70 px-2.5 py-1 text-[0.65rem] font-medium text-muted">
              {project.status}
            </span>
          </div>

          <h2 id="project-modal-title" className="mt-4 text-2xl font-semibold text-ink sm:text-3xl">
            {project.title}
          </h2>
          <p className="mt-1 text-sm font-medium text-accent">{project.subtitle}</p>

          <p className="mt-4 text-sm leading-7 text-muted">{project.description}</p>

          <div className="mt-6 grid gap-6 sm:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h3 className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
                Key features
              </h3>
              <ul className="mt-3 space-y-2.5">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-2.5 text-[0.83rem] leading-6 text-muted">
                    <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                      <Check size={10} strokeWidth={3} aria-hidden="true" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
                Technologies
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>

              <h3 className="mt-6 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
                Project links
              </h3>
              <div className="mt-3 flex flex-col gap-2">
                {project.repo ? (
                  <Button as="a" href={project.repo} variant="secondary" size="sm" className="justify-start">
                    <FaGithub size={14} aria-hidden="true" />
                    View repository
                  </Button>
                ) : (
                  <p className="text-xs leading-5 text-muted">Repository link not published yet.</p>
                )}
                {project.demo ? (
                  <Button as="a" href={project.demo} variant="secondary" size="sm" className="justify-start">
                    <ExternalLink size={14} aria-hidden="true" />
                    Open live demo
                  </Button>
                ) : (
                  <p className="text-xs leading-5 text-muted">Live demo link not published yet.</p>
                )}
              </div>
            </div>
          </div>

          <p className="mt-7 border-t border-line pt-4 text-[0.7rem] leading-5 text-muted">
            Screenshots and links can be added as the project evolves. The preview shown here is a custom
            interface illustration based on the project scope.
          </p>
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  )
}

