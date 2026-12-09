import { Link } from 'react-router'

const styles = {
  primary: 'bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]',
  outline: 'border border-[var(--line)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]',
  quiet: 'text-[var(--muted)] hover:text-[var(--text)]',
}

export default function Button({ to, href, variant = 'primary', children, className = '', ...props }) {
  const classes = `inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 text-[11px] font-extrabold uppercase tracking-[0.15em] transition-colors ${styles[variant]} ${className}`
  if (to) return <Link to={to} className={classes} {...props}>{children}</Link>
  if (href) return <a href={href} className={classes} {...props}>{children}</a>
  return <button className={classes} {...props}>{children}</button>
}
