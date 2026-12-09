import Card from '../components/Card.jsx'
import { projects } from '../data/projects.js'

export default function Projects() {
  return <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12"><p className="section-kicker">Portfólio / 2026</p><h1 className="section-title mt-4">Projetos<span className="text-[var(--accent)]">.</span></h1><p className="mt-5 max-w-2xl leading-8 text-[var(--muted)]">Quatro trabalhos desenvolvidos em equipe ao longo do ano. Cada um partiu de um problema concreto e foi apresentado com sua solução.</p><div className="mt-14 grid gap-4 md:grid-cols-2">{projects.map(project => <Card key={project.slug} project={project} />)}</div></section>
}
