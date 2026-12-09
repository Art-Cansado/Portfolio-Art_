import { useRepositories } from '../hooks/useRepositories.js'
import Button from '../components/Button.jsx'

export default function GitHub() {
  const { status, repos, error } = useRepositories()
  return <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12"><p className="section-kicker">API pública / GitHub</p><h1 className="section-title mt-4">Código em<br /><span className="text-[var(--accent)]">movimento.</span></h1><p className="mt-5 max-w-2xl leading-8 text-[var(--muted)]">Esta página consulta a API pública do GitHub e mostra os repositórios mais recentes da conta Art-Cansado.</p><div className="mt-7"><Button href="https://github.com/Art-Cansado" target="_blank" rel="noreferrer" variant="outline">Visitar perfil ↗</Button></div>
    {status === 'loading' && <p role="status" className="mt-14 text-[var(--muted)]">Carregando repositórios...</p>}
    {status === 'error' && <div role="alert" className="mt-14 border border-[var(--accent)] p-6"><p>{error}</p><p className="mt-2 text-sm text-[var(--muted)]">Você ainda pode acessar os projetos diretamente no GitHub.</p></div>}
    {status === 'success' && <><p role="status" className="mono mt-14 text-[11px] uppercase tracking-widest text-[var(--muted)]">{repos.length} repositórios encontrados</p><div className="mt-4 grid gap-4 md:grid-cols-2">{repos.slice(0, 12).map(repo => <article key={repo.id} className="border border-[var(--line)] bg-[var(--panel)] p-6 transition-colors hover:border-[var(--accent)]"><p className="mono text-[10px] text-[var(--accent)]">{repo.language || 'Repositório'}</p><h2 className="mt-4 break-words text-xl font-extrabold">{repo.name}</h2><p className="mt-3 min-h-12 text-sm leading-6 text-[var(--muted)]">{repo.description || 'Código e atividades publicados no GitHub.'}</p><a href={repo.html_url} target="_blank" rel="noreferrer" className="mt-5 inline-block text-xs font-bold uppercase tracking-widest hover:text-[var(--accent)]">Abrir repositório ↗</a></article>)}</div></>}
  </section>
}
