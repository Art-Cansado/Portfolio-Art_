import Button from '../components/Button.jsx'

export default function Contact() {
  return <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12"><p className="section-kicker">Contato / Art_</p><h1 className="section-title mt-5">Vamos<br /><span className="text-[var(--accent)]">conversar?</span></h1><p className="mt-7 max-w-xl text-base leading-8 text-[var(--muted)]">Para trocar ideias sobre projetos, desenvolvimento ou colaboração, fale comigo por e-mail ou acompanhe meu trabalho no GitHub.</p><div className="mt-10 flex flex-wrap gap-3"><Button href="mailto:arthursarges5@gmail.com">Enviar e-mail ↗</Button><Button href="https://github.com/Art-Cansado" target="_blank" rel="noreferrer" variant="outline">Meu GitHub ↗</Button></div><p className="mono mt-14 break-all text-sm text-[var(--muted)]">arthursarges5@gmail.com</p></section>
}
