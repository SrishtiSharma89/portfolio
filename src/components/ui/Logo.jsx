export function Logo({ withText = true, className = '' }) {
  return (
    <a href="#home" className={`group flex items-center gap-3 ${className}`}>
      <span className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-[#0A1224] ring-1 ring-accent/35 transition-transform duration-300 group-hover:-translate-y-0.5">
        <span
          className="absolute inset-0 bg-gradient-to-br from-accent/35 via-transparent to-accent-2/25 opacity-90"
          aria-hidden="true"
        />
        <span className="relative font-display text-[0.82rem] font-semibold tracking-[0.06em] text-white">
          SS
        </span>
      </span>
      {withText && (
        <span className="hidden flex-col leading-none sm:flex">
          <span className="font-display text-sm font-semibold tracking-tight text-ink">Srishti Sharma</span>
          <span className="mt-1.5 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted">
            Full-Stack Developer
          </span>
        </span>
      )}
    </a>
  )
}

