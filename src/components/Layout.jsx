import { Outlet, ScrollRestoration } from 'react-router'
import Header from './Header.jsx'
import Footer from './Footer.jsx'

export default function Layout() {
  return <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors"><Header /><main id="conteudo"><Outlet /></main><Footer /><ScrollRestoration /></div>
}
