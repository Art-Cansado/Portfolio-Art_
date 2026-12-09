import Button from '../components/Button.jsx'

export default function NotFound() {
  return <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12"><p className="section-kicker">404 / Página não encontrada</p><h1 className="section-title mt-5">Esse caminho<br /><span className="text-[var(--accent)]">não existe.</span></h1><div className="mt-10"><Button to="/">Voltar ao início ↗</Button></div></section>
}
