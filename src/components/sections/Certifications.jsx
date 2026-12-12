import { Award, BadgeCheck, CalendarDays, Sparkles } from 'lucide-react'
import { certifications } from '../../data/education'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Certifications() {
  return (
    <section
      id="certifications"
      className="section-pad relative border-y border-line/60 bg-surface/25"
    >
      <div className="section-shell">
        <SectionHeading
          eyebrow="Certifications"
          title="Credentials that mark the path."
          description="Formal recognition from training programs and scholarship qualifiers that support my continued growth in software development."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {certifications.map((item, index) => (
            <Reveal key={item.title} delay={0.06 * index}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-line bg-surface/80 p-6 shadow-card transition-colors hover:border-accent/35 sm:p-7">
                <div
                  className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-accent/[0.06] blur-2xl"
                  aria-hidden="true"
                />

                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-elevated/70 text-accent">
                    <BadgeCheck size={19} aria-hidden="true" />
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-line bg-elevated/70 px-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-muted">
                    <CalendarDays size={10} aria-hidden="true" />
                    {item.period}
                  </span>
                </div>

                <h3 className="mt-5 text-base font-semibold leading-6 text-ink">{item.title}</h3>
                <p className="mt-1 text-sm font-medium text-accent">{item.issuer}</p>
                <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.16} className="mt-5">
          <div className="flex flex-col gap-4 rounded-2xl border border-dashed border-line bg-surface/50 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                <Award size={16} aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-medium text-ink">Currently continuing professional development</p>
                <p className="mt-1 text-xs leading-5 text-muted">
                  Through my internship at Clouds Nepal Web and independent project work.
                </p>
              </div>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">
              <Sparkles size={12} aria-hidden="true" />
              Always learning
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
