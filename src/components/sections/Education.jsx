import { BadgeCheck, CalendarDays, GraduationCap } from 'lucide-react'
import { education } from '../../data/education'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Education() {
  return (
    <section id="education" className="section-pad relative">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Education"
          title="A foundation built with intention."
          description="My academic path started in Biology and moved into computer applications. That transition taught me how to learn independently — a skill I rely on every day as a developer."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {education.map((item, index) => (
            <Reveal key={item.degree} delay={0.06 * index}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/80 p-5 shadow-card transition-colors hover:border-accent/30 sm:p-6">
                <div
                  className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full bg-accent/[0.06] blur-2xl"
                  aria-hidden="true"
                />

                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-elevated/70 text-accent">
                      <GraduationCap size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold leading-6 text-ink">{item.degree}</h3>
                      <p className="mt-0.5 text-sm font-medium text-accent">{item.institution}</p>
                    </div>
                  </div>
                  <span
                    className={`inline-flex w-fit items-center gap-1.5 rounded-md border px-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.1em] ${
                      item.status === 'In progress'
                        ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                        : 'border-line bg-elevated/70 text-muted'
                    }`}
                  >
                    <CalendarDays size={10} aria-hidden="true" />
                    {item.period}
                  </span>
                </div>

                <p className="mt-4 flex-1 text-sm leading-6 text-muted">{item.description}</p>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
                  <span className="inline-flex items-center gap-1.5 text-[0.68rem] font-medium text-muted">
                    <BadgeCheck size={11} aria-hidden="true" />
                    {item.status}
                  </span>
                  {item.detail && (
                    <>
                      <span className="size-1 rounded-full bg-line" aria-hidden="true" />
                      <span className="text-[0.68rem] font-medium text-muted">{item.detail}</span>
                    </>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
