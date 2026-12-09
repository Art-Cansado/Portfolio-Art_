import { Link } from 'react-router'

export default function Card({ project }) {
  return (
    <article className={`project-card group relative flex min-h-[340px] flex-col overflow-hidden border border-[var(--line)] p-6 sm:p-8 tone-${project.tone}`}>
      <div className="project-card-glow" aria-hidden="true" />
      <div className="relative flex items-start justify-between gap-4">
        <span className="mono text-[11px] text-[var(--muted)]">/{project.number} — {project.category}</span>
        <span className="mono text-[11px] text-[var(--muted)]">{project.year}</span>
      </div>
      <div className="relative mt-auto">
        <p className="mono mb-3 text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">{project.featured ? 'Projeto atual' : 'Projeto desenvolvido'}</p>
        <h3 className="max-w-md text-3xl font-extrabold tracking-[-0.06em] sm:text-4xl">{project.shortTitle}<span className="text-[var(--accent)]">.</span></h3>
        <p className="mt-4 max-w-sm text-sm leading-7 text-[var(--muted)]">{project.summary}</p>
        <Link to={`/projetos/${project.slug}`} className="mt-7 inline-flex min-h-10 items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] hover:text-[var(--accent)]" aria-label={`Ver detalhes de ${project.title}`}>
          Ver projeto <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  )
}
