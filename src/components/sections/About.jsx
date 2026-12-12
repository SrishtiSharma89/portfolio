import { BrainCircuit, Code2, Database, GraduationCap, MapPin, Sparkles } from 'lucide-react'
import { profile } from '../../data/profile'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const focusIcons = [Code2, Database, BrainCircuit]

const atAGlance = [
  { label: 'Education', value: 'BCA, SchEMS College', icon: GraduationCap },
  { label: 'Currently', value: 'Clouds Nepal Web intern', icon: Sparkles },
  { label: 'Based in', value: 'Kathmandu, Nepal', icon: MapPin },
]

export function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="section-shell">
        <SectionHeading
          eyebrow="About"
          title="A developer shaped by curiosity and deliberate practice."
          description="I am early in my career, but I take the work seriously. Here is where I am coming from, what I am building toward, and how I approach development."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
          <div>
            <Reveal>
              <p className="text-lg leading-8 text-ink/90">{profile.about.intro}</p>
            </Reveal>

            <div className="mt-6 space-y-5">
              {profile.about.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 24)} delay={0.06 * (index + 1)}>
                  <p className="text-[0.98rem] leading-7 text-muted">{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.18} className="mt-8">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">How I like to work</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {profile.about.values.map((value) => (
                  <span
                    key={value}
                    className="rounded-lg border border-line bg-surface/70 px-3 py-1.5 text-xs font-medium text-muted"
                  >
                    {value}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-2xl border border-line bg-surface/80 p-6 shadow-card sm:p-7">
              <div
                className="pointer-events-none absolute -right-10 -top-10 font-display text-[8rem] font-bold leading-none text-accent/[0.06]"
                aria-hidden="true"
              >
                SS
              </div>
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-accent">At a glance</p>
              <div className="mt-6 space-y-5">
                {atAGlance.map((item) => {
                  const Icon = item.icon
                  return (
                    <div key={item.label} className="flex items-start gap-3">
                      <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border border-line bg-elevated/70 text-accent">
                        <Icon size={15} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted">
                          {item.label}
                        </p>
                        <p className="mt-1 text-sm font-medium text-ink">{item.value}</p>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="mt-7 border-t border-line pt-5">
                <p className="text-sm leading-6 text-muted">
                  I am most motivated by work where I can learn something new, improve the experience for the
                  person using it, and leave the codebase clearer than I found it.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {profile.about.focus.map((item, index) => {
            const Icon = focusIcons[index] ?? Code2
            return (
              <Reveal key={item.title} delay={0.06 * index}>
                <div className="group h-full rounded-xl border border-line bg-surface/60 p-5 transition-colors hover:border-accent/35 hover:bg-surface">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-8 place-items-center rounded-lg bg-accent-soft text-accent transition-transform duration-300 group-hover:-translate-y-0.5">
                      <Icon size={15} aria-hidden="true" />
                    </span>
                    <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
