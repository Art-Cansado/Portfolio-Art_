import { NavLink } from 'react-router'
import { useTheme } from '../hooks/useTheme.js'

const nav = [['/', 'Início'], ['/projetos', 'Projetos'], ['/sobre', 'Sobre'], ['/github', 'GitHub'], ['/contato', 'Contato']]

export default function Header() {
  const { theme, toggleTheme } = useTheme()
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--header)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4 sm:px-8 lg:px-12">
        <NavLink to="/" className="text-2xl font-black tracking-[-0.1em]" aria-label="Art, início">Art<span className="text-[var(--accent)]">_</span></NavLink>
        <nav aria-label="Menu principal" className="order-3 flex w-full gap-5 overflow-x-auto py-1 sm:order-2 sm:w-auto sm:gap-7">
          {nav.map(([path, label]) => <NavLink key={path} to={path} end={path === '/'} className={({ isActive }) => `whitespace-nowrap text-[10px] font-extrabold uppercase tracking-[0.14em] transition-colors ${isActive ? 'text-[var(--accent)]' : 'text-[var(--muted)] hover:text-[var(--text)]'}`}>{label}</NavLink>)}
        </nav>
        <button type="button" onClick={toggleTheme} className="order-2 min-h-10 border border-[var(--line)] px-3 text-[10px] font-bold uppercase tracking-widest hover:border-[var(--accent)] sm:order-3" aria-label={`Ativar tema ${theme === 'dark' ? 'claro' : 'escuro'}`}>
          {theme === 'dark' ? '☼ Claro' : '☾ Escuro'}
        </button>
      </div>
    </header>
  )
}
