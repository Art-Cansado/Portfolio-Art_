import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import { projects } from '../data/projects.js'

export default function Home() {
  return <>
    <section className="relative overflow-hidden border-b border-[var(--line)]">
      <div className="hero-grid absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-24 pt-24 sm:px-8 lg:grid-cols-[1.3fr_.7fr] lg:items-end lg:px-12 lg:pb-32 lg:pt-36">
        <div className="relative"><p className="mono mb-8 flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]"><span className="inline-block h-2 w-2 rounded-full bg-[var(--accent)]" /> Portfólio / 2026</p>
          <h1 className="max-w-4xl text-[clamp(3.7rem,10vw,9rem)] font-black leading-[0.95] tracking-[-0.09em]">Ideias que<br />ganham <span className="text-[var(--accent)]">forma.</span></h1>
          <p className="mt-9 max-w-xl text-base leading-8 text-[var(--muted)] sm:text-lg">Sou Arthur Sarges. Estudo Engenharia da Computação e crio projetos que unem tecnologia, organização e experiência das pessoas.</p>
          <div className="mt-9 flex flex-wrap gap-3"><Button to="/projetos">Explorar projetos <span aria-hidden="true">↗</span></Button><Button to="/sobre" variant="outline">Sobre mim</Button></div>
        </div>
        <div className="relative border-l border-[var(--accent)] pl-6 lg:mb-2"><p className="mono text-[10px] uppercase tracking-widest text-[var(--accent)]">Atualmente</p><p className="mt-4 text-2xl font-extrabold tracking-tight">Manual de Sobrevivência do Aluno da CEUMA</p><p className="mt-4 text-sm leading-7 text-[var(--muted)]">Um guia para ajudar estudantes a se localizar e encontrar o que precisam no campus.</p><Button to="/projetos/manual-ceuma" variant="quiet" className="mt-4 !px-0">Conhecer o projeto ↗</Button></div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 border-t border-[var(--line)] px-5 py-5 sm:px-8 lg:px-12"><span className="mono text-[10px] uppercase tracking-widest text-[var(--muted)]">Engenharia da Computação · CEUMA</span><span className="mono text-[10px] uppercase tracking-widest text-[var(--muted)]">Design / Desenvolvimento / Soluções</span></div>
    </section>
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12" aria-labelledby="projetos-home"><div className="mb-10 flex flex-wrap items-end justify-between gap-5"><div><p className="section-kicker">01 / Trabalho selecionado</p><h2 id="projetos-home" className="section-title">Projetos<span className="text-[var(--accent)]">.</span></h2></div><Button to="/projetos" variant="quiet">Todos os projetos ↗</Button></div><div className="grid gap-4 md:grid-cols-2">{projects.map(project => <Card key={project.slug} project={project} />)}</div></section>
    <section className="border-t border-[var(--line)] bg-[var(--panel)] px-5 py-20 sm:px-8 lg:px-12"><div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-end"><div><p className="section-kicker">02 / Vamos conversar</p><h2 className="section-title max-w-2xl">Tem uma ideia?<br /><span className="text-[var(--accent)]">Vamos construir.</span></h2></div><Button href="mailto:arthursarges5@gmail.com">Enviar e-mail ↗</Button></div></section>
  </>
}
