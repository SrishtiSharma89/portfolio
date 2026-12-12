import { ArrowUpRight, BriefcaseBusiness, MapPin } from 'lucide-react'
import { experience } from '../../data/experience'
import { Badge } from '../ui/Badge'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Experience() {
  return (
    <section id="experience" className="section-pad relative">
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div className="self-start lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Experience"
              title="Learning by doing, in real environments."
              description="Alongside my studies, I have worked in a technical internship and a client-facing marketing role — both have shaped how I communicate, organize work, and solve problems."
            />

            <Reveal delay={0.12} className="mt-8">
              <a
                href="#contact"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface/70 p-5 transition-colors hover:border-accent/40 hover:bg-surface"
              >
                <div>
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted">Now</p>
                  <p className="mt-1.5 text-sm font-medium text-ink">Interning at Clouds Nepal Web</p>
                  <p className="mt-1 text-xs leading-5 text-muted">Python · Django · Data Science</p>
                </div>
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                />
              </a>
            </Reveal>
          </div>

          <ol className="relative space-y-6 border-l border-line pl-6 sm:pl-8">
            {experience.map((item, index) => (
              <li key={`${item.company}-${item.period}`} className="relative">
                <span
                  className={`absolute -left-[1.9rem] top-7 grid size-3.5 place-items-center rounded-full border-2 sm:-left-[2.4rem] ${
                    item.current
                      ? 'border-accent bg-bg'
                      : 'border-line bg-surface'
                  }`}
                  aria-hidden="true"
                >
                  {item.current && <span className="size-1.5 rounded-full bg-accent" />}
                </span>

                <Reveal delay={0.06 * index}>
                  <article
                    className={`relative overflow-hidden rounded-2xl border bg-surface/80 p-5 shadow-card transition-colors sm:p-6 ${
                      item.current ? 'border-accent/30' : 'border-line hover:border-accent/25'
                    }`}
                  >
                    {item.current && (
                      <div
                        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent"
                        aria-hidden="true"
                      />
                    )}

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-3">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-elevated/70 text-accent">
                          <BriefcaseBusiness size={17} aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="text-base font-semibold leading-6 text-ink">{item.role}</h3>
                          <p className="mt-0.5 text-sm font-medium text-accent">{item.company}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                        <span className="font-mono text-[0.64rem] uppercase tracking-[0.12em] text-muted">
                          {item.period}
                        </span>
                        {item.current && (
                          <span className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[0.65rem] font-medium text-emerald-600 dark:text-emerald-400">
                            Current
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-6 text-muted">{item.summary}</p>

                    <ul className="mt-4 space-y-2.5">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-2.5 text-[0.83rem] leading-6 text-muted">
                          <span className="mt-2 size-1 shrink-0 rounded-full bg-accent/70" aria-hidden="true" />
                          {highlight}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
                      {item.tech.map((tech) => (
                        <Badge key={tech}>{tech}</Badge>
                      ))}
                      <span className="ml-auto inline-flex items-center gap-1.5 text-[0.68rem] text-muted">
                        <MapPin size={11} aria-hidden="true" />
                        {item.location}
                      </span>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

