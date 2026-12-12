import { motion, useReducedMotion } from 'framer-motion'
import { SiDjango, SiPython, SiReact } from 'react-icons/si'

const codeLines = [
  {
    number: 1,
    content: (
      <>
        <span className="text-[#8FA3C4]">// portfolio.jsx</span>
      </>
    ),
  },
  {
    number: 2,
    content: (
      <>
        <span className="text-[#C792EA]">const</span> <span className="text-[#EEFFFF]">developer</span>{' '}
        <span className="text-[#89A4C7]">=</span> <span className="text-[#89A4C7]">{'{'}</span>
      </>
    ),
  },
  {
    number: 3,
    content: (
      <>
        {'  '}
        <span className="text-[#82AAFF]">name</span>
        <span className="text-[#89A4C7]">:</span> <span className="text-[#C3E88D]">'Srishti Sharma'</span>
        <span className="text-[#89A4C7]">,</span>
      </>
    ),
  },
  {
    number: 4,
    content: (
      <>
        {'  '}
        <span className="text-[#82AAFF]">role</span>
        <span className="text-[#89A4C7]">:</span>{' '}
        <span className="text-[#C3E88D]">'Full-Stack Developer'</span>
        <span className="text-[#89A4C7]">,</span>
      </>
    ),
  },
  {
    number: 5,
    content: (
      <>
        {'  '}
        <span className="text-[#82AAFF]">stack</span>
        <span className="text-[#89A4C7]">:</span> <span className="text-[#89A4C7]">[</span>
        <span className="text-[#C3E88D]">'Python'</span>
        <span className="text-[#89A4C7]">,</span> <span className="text-[#C3E88D]">'Django'</span>
        <span className="text-[#89A4C7]">,</span> <span className="text-[#C3E88D]">'React'</span>
        <span className="text-[#89A4C7]">],</span>
      </>
    ),
  },
  {
    number: 6,
    content: (
      <>
        {'  '}
        <span className="text-[#82AAFF]">learning</span>
        <span className="text-[#89A4C7]">:</span> <span className="text-[#C3E88D]">'Data Science'</span>
        <span className="text-[#89A4C7]">,</span>
      </>
    ),
  },
  {
    number: 7,
    content: (
      <>
        {'  '}
        <span className="text-[#82AAFF]">openTo</span>
        <span className="text-[#89A4C7]">:</span>{' '}
        <span className="text-[#C3E88D]">'Opportunities'</span>
        <span className="text-[#89A4C7]">,</span>
      </>
    ),
  },
  { number: 8, content: <span className="text-[#89A4C7]">{'}'}</span> },
  { number: 9, content: <span className="text-[#8FA3C4]"> </span> },
  {
    number: 10,
    content: (
      <>
        <span className="text-[#C792EA]">function</span> <span className="text-[#82AAFF]">build</span>
        <span className="text-[#89A4C7]">(</span>
        <span className="text-[#F78C6C]">idea</span>
        <span className="text-[#89A4C7]">)</span> <span className="text-[#89A4C7]">{'{'}</span>
      </>
    ),
  },
  {
    number: 11,
    content: (
      <>
        {'  '}
        <span className="text-[#C792EA]">return</span> <span className="text-[#89A4C7]">{'{'}</span>{' '}
        <span className="text-[#82AAFF]">design</span>
        <span className="text-[#89A4C7]">,</span> <span className="text-[#82AAFF]">code</span>
        <span className="text-[#89A4C7]">,</span> <span className="text-[#82AAFF]">ship</span>
        <span className="text-[#89A4C7]">:</span> <span className="text-[#F78C6C]">true</span>{' '}
        <span className="text-[#89A4C7]">{'}'}</span>
      </>
    ),
  },
  { number: 12, content: <span className="text-[#89A4C7]">{'}'}</span> },
]

const floatingTech = [
  { icon: SiPython, label: 'Python', className: '-left-3 top-24 sm:-left-5', delay: 0 },
  { icon: SiDjango, label: 'Django', className: '-right-2 top-12 sm:-right-4', delay: 0.6 },
  { icon: SiReact, label: 'React', className: '-right-4 bottom-28 sm:-right-6', delay: 1.2 },
]

export function CodeEditor() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="relative mx-auto w-full max-w-[34rem] lg:mr-0">
      <div
        className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-accent/15 via-transparent to-accent-2/10 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="absolute -inset-px -z-10 rounded-[1.35rem] bg-gradient-to-br from-accent/40 via-line/30 to-accent-2/30 opacity-70"
        aria-hidden="true"
      />

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 26, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden rounded-[1.25rem] border border-[#1D2A42] bg-[#0A111F] shadow-[0_40px_100px_-40px_rgba(2,8,20,0.85)]"
      >
        <div className="flex items-center justify-between border-b border-[#16233A] bg-[#0C1526] px-4 py-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-[#FF5F57]/80" />
            <span className="size-2.5 rounded-full bg-[#FEBC2E]/80" />
            <span className="size-2.5 rounded-full bg-[#28C840]/80" />
          </div>
          <div className="flex items-center gap-2 rounded-md border border-[#1D2A42] bg-[#0A111F] px-2.5 py-1">
            <span className="size-1.5 rounded-full bg-[#61DAFB]" aria-hidden="true" />
            <span className="font-mono text-[0.62rem] text-[#A9B8D4]">portfolio.jsx</span>
          </div>
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-[#94A3B8]">SS</span>
        </div>

        <div className="flex gap-3 overflow-hidden px-3 py-4 sm:px-4 sm:py-5">
          <div
            className="flex select-none flex-col text-right font-mono text-[0.6rem] leading-[1.75rem] text-[#7C8DB0] sm:text-[0.65rem]"
            aria-hidden="true"
          >
            {codeLines.map((line) => (
              <span key={line.number}>{line.number}</span>
            ))}
          </div>
          <pre className="min-w-0 overflow-hidden font-mono text-[0.62rem] leading-[1.75rem] text-[#D6E2F5] sm:text-[0.7rem]">
            <code>
              {codeLines.map((line) => (
                <div key={line.number} className="whitespace-pre">
                  {line.content}
                </div>
              ))}
            </code>
          </pre>
        </div>

        <div className="border-t border-[#16233A] bg-[#08101D] px-4 py-3 font-mono text-[0.62rem] leading-5">
          <p className="text-[#7D8FB3]">
            <span className="text-[#4ADE80]">&gt;</span> <span className="text-[#A9B8D4]">npm run dev</span>
          </p>
          <p className="text-[#94A3B8]">
            local: <span className="text-[#61DAFB]">http://localhost:5173</span>
          </p>
          <p className="text-[#A9B8D4]">
            ready in <span className="text-[#C3E88D]">312 ms</span>
            <span className="animate-caret ml-1 inline-block h-3 w-1.5 translate-y-0.5 bg-[#61DAFB]" aria-hidden="true" />
          </p>
        </div>
      </motion.div>

      {floatingTech.map((tech) => {
        const Icon = tech.icon
        return (
          <motion.div
            key={tech.label}
            animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: tech.delay }}
            className={`absolute hidden items-center gap-2 rounded-full border border-line bg-surface/95 px-3 py-1.5 shadow-card backdrop-blur sm:flex ${tech.className}`}
          >
            <Icon size={14} aria-hidden="true" className="text-accent" />
            <span className="font-mono text-[0.62rem] font-medium text-ink">{tech.label}</span>
          </motion.div>
        )
      })}

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.65 }}
        className="absolute -bottom-6 left-4 flex items-center gap-2.5 rounded-xl border border-line bg-surface/95 px-3.5 py-2.5 shadow-card backdrop-blur sm:left-8"
      >
        <span className="relative flex size-2" aria-hidden="true">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
        </span>
        <span className="text-[0.7rem] font-medium text-ink">Open to opportunities</span>
      </motion.div>
    </div>
  )
}

