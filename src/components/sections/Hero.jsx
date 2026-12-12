import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, ArrowRight, Download, MapPin, Send } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { profile } from '../../data/profile'
import { Button } from '../ui/Button'
import { CodeEditor } from '../visuals/CodeEditor'

const facts = [
  { label: 'Currently', value: 'Intern at Clouds Nepal Web' },
  { label: 'Studying', value: 'BCA · Pokhara University' },
  { label: 'Based in', value: 'Kathmandu, Nepal' },
]

export function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="home" className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-40">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-32 top-10 -z-10 size-[30rem] rounded-full bg-accent/10 blur-[110px]"
        aria-hidden="true"
      />

      <div className="section-shell">
        <div className="grid items-center gap-14 pb-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:pb-24">
          <div className="max-w-2xl">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex flex-wrap items-center gap-x-3 gap-y-2 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-xs text-muted backdrop-blur"
            >
              <span className="inline-flex items-center gap-2">
                <span className="relative flex size-1.5" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
                </span>
                Available for opportunities
              </span>
              <span className="hidden h-3 w-px bg-line sm:block" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={12} aria-hidden="true" />
                Kathmandu, Nepal
              </span>
            </motion.div>

            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.04em] text-ink sm:text-6xl lg:text-[4.15rem]"
            >
              Hi, I&apos;m <span className="text-gradient">Srishti Sharma.</span>
            </motion.h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-lg font-medium leading-8 text-ink/90 sm:text-xl"
            >
              Building thoughtful digital experiences through code.
            </motion.p>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-xl text-[0.98rem] leading-7 text-muted sm:text-base"
            >
              {profile.hero.description}
            </motion.p>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button as="a" href="#projects" size="lg">
                View My Projects
                <ArrowRight size={17} aria-hidden="true" />
              </Button>
              <Button as="a" href={profile.resume} download="Srishti-Sharma-CV.pdf" variant="secondary" size="lg">
                <Download size={16} aria-hidden="true" />
                Download CV
              </Button>
              <Button as="a" href="#contact" variant="ghost" size="lg">
                <Send size={16} aria-hidden="true" />
                Contact Me
              </Button>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.42 }}
              className="mt-7 flex items-center gap-4"
            >
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent"
              >
                <FaGithub size={16} aria-hidden="true" />
                GitHub
              </a>
              <span className="h-4 w-px bg-line" aria-hidden="true" />
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent"
              >
                <FaLinkedinIn size={16} aria-hidden="true" />
                LinkedIn
              </a>
              <span className="h-4 w-px bg-line" aria-hidden="true" />
              <a
                href="#about"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-accent"
              >
                More about me
                <ArrowDownRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </a>
            </motion.div>
          </div>

          <div className="lg:pl-2">
            <CodeEditor />
          </div>
        </div>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line/70 sm:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.label} className="bg-surface/80 px-5 py-4 backdrop-blur">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted">{fact.label}</p>
              <p className="mt-1.5 text-sm font-medium text-ink">{fact.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

