import { Link } from 'react-router'

export default function Footer() {
  return <footer className="border-t border-[var(--line)] px-5 py-10 sm:px-8 lg:px-12">
    <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-end">
      <div><Link to="/" className="text-3xl font-black tracking-[-0.1em]">Art<span className="text-[var(--accent)]">_</span></Link><p className="mt-2 text-xs text-[var(--muted)]">Desenvolvendo ideias, criando soluções.</p></div>
      <div className="flex flex-wrap gap-6 text-[11px] font-bold uppercase tracking-widest"><a href="https://github.com/Art-Cansado" target="_blank" rel="noreferrer" className="hover:text-[var(--accent)]">GitHub ↗</a><a href="mailto:arthursarges5@gmail.com" className="hover:text-[var(--accent)]">E-mail ↗</a></div>
      <span className="mono text-[10px] text-[var(--muted)]">© {new Date().getFullYear()} Arthur Sarges</span>
    </div>
  </footer>
}
