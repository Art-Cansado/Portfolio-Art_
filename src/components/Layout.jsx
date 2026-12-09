import { Outlet, useLocation } from 'react-router'
import { useEffect } from 'react'
import Header from './Header.jsx'
import Footer from './Footer.jsx'

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors"><Header /><main id="conteudo"><Outlet /></main><Footer /></div>
}
