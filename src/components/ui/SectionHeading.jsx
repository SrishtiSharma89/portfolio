import { Reveal } from './Reveal'

export function SectionHeading({ eyebrow, title, description, align = 'left', className = '' }) {
  const centered = align === 'center'

  return (
    <Reveal className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      <div className={`flex items-center gap-3 ${centered ? 'justify-center' : ''}`}>
        <span className="h-px w-8 bg-accent/80" aria-hidden="true" />
        <span className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.22em] text-accent">
          {eyebrow}
        </span>
      </div>
      <h2 className="mt-4 text-3xl font-semibold leading-[1.1] text-ink sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-[0.98rem] leading-7 text-muted sm:text-base ${centered ? 'mx-auto' : ''}`}>
          {description}
        </p>
      )}
    </Reveal>
  )
}
