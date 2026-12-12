import { skillGroups } from '../../data/skills'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Skills() {
  return (
    <section id="skills" className="section-pad relative border-y border-line/60 bg-surface/25">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Technical Skills"
          title="A practical toolkit, built project by project."
          description="I work across the stack — from database models and REST APIs to responsive React interfaces. These are the languages, frameworks, and tools I have used in coursework and personal projects."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={0.04 * index}>
              <div className="group h-full rounded-2xl border border-line bg-surface/80 p-5 shadow-card transition-colors duration-300 hover:border-accent/35 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-base font-semibold text-ink">{group.title}</h3>
                    <p className="mt-1.5 text-[0.82rem] leading-5 text-muted">{group.description}</p>
                  </div>
                  <span className="font-mono text-[0.6rem] tracking-[0.2em] text-muted/70">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const Icon = skill.icon
                    return (
                      <li
                        key={skill.name}
                        className="flex items-center gap-2 rounded-lg border px-2.5 py-1.5 transition-transform duration-200 hover:-translate-y-0.5"
                        style={{
                          borderColor: `${skill.color}33`,
                          backgroundColor: `${skill.color}12`,
                        }}
                      >
                        <Icon size={14} aria-hidden="true" style={{ color: skill.color }} />
                        <span className="text-xs font-medium text-ink">{skill.name}</span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mt-6">
          <p className="text-center text-xs leading-5 text-muted">
            Skills reflect hands-on academic and project experience — no arbitrary proficiency scores.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
