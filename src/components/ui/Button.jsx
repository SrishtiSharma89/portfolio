const baseStyles =
  'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-50'

const variants = {
  primary:
    'bg-accent text-white shadow-[0_10px_30px_-14px_rgb(var(--accent)/0.9)] hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-16px_rgb(var(--accent)/0.85)] dark:text-slate-950',
  secondary:
    'border border-line bg-surface/80 text-ink shadow-[0_1px_0_rgb(255_255_255/0.04)] backdrop-blur hover:-translate-y-0.5 hover:border-accent/40 hover:bg-elevated',
  ghost: 'text-muted hover:bg-elevated hover:text-ink',
  outline: 'border border-line text-ink hover:border-accent/50 hover:text-accent',
}

const sizes = {
  sm: 'h-9 px-3.5 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-[0.95rem]',
}

export function Button({
  as = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  href,
  children,
  ...props
}) {
  const Component = as
  const isExternal = typeof href === 'string' && /^https?:\/\//.test(href)

  return (
    <Component
      href={href}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...(isExternal ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
      {...props}
    >
      {children}
    </Component>
  )
}
