export function Badge({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-md border border-line bg-elevated/70 px-2.5 py-1 font-mono text-[0.68rem] font-medium tracking-wide text-muted ${className}`}
    >
      {children}
    </span>
  )
}
