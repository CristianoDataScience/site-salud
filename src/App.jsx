import { useEffect, useState } from 'react'
import { NAV, SERVICES, STEPS, FAQ, INSTAGRAM, waLink } from './data.js'

const Logo = ({ size = 48 }) => (
  <img src="/logo.png" alt="Saludi" width={size} height={size} className="logo" />
)

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
      <div className="container nav__inner">
        <a href="#inicio" className="brand" onClick={() => setOpen(false)}>
          <Logo size={46} />
          <span>Saludi<small>Reforço escolar</small></span>
        </a>
        <nav className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Principal">
          {NAV.map((i) => (
            <a key={i.href} href={i.href} onClick={() => setOpen(false)}>{i.label}</a>
          ))}
          <a className="btn btn--accent btn--sm" href={waLink()} target="_blank" rel="noreferrer">Fale conosco</a>
        </nav>
        <button className="burger" aria-label="Abrir menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero__grid">
        <div className="hero__text">
          <span className="pill">👩‍🏫 Aulas de reforço escolar</span>
          <h1>Aprender pode ser <em>leve</em>, <br />próximo e <em>individual</em>.</h1>
          <p>Reforço escolar online para o ensino fundamental, com a professora Salete Gil. Atenção total ao seu filho, no ritmo dele.</p>
          <div className="hero__cta">
            <a className="btn btn--accent" href={waLink()} target="_blank" rel="noreferrer">Quero saber mais</a>
            <a className="btn btn--ghost" href="#como-funciona">Como funciona</a>
          </div>
          <ul className="hero__badges">
            <li>✔ Individualizado</li><li>✔ Online</li><li>✔ Ensino fundamental</li>
          </ul>
        </div>
        <div className="hero__art">
          <div className="hero__blob" />
          <Logo size={340} />
          <div className="float float--a">📖 Reforço</div>
          <div className="float float--b">⭐ Confiança</div>
        </div>
      </div>
      <svg className="wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,40 C240,100 480,0 720,40 C960,80 1200,10 1440,50 L1440,90 L0,90 Z" fill="#fff" />
      </svg>
    </section>
  )
}

function Section({ id, eyebrow, title, children, tone }) {
  return (
    <section id={id} className={`section ${tone || ''}`}>
      <div className="container">
        <div className="section__head">
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
        </div>
        {children}
      </div>
    </section>
  )
}

function About() {
  return (
    <Section id="sobre" eyebrow="Sobre a Saludi" title="Ensinar com carinho muda a relação com a escola">
      <div className="about">
        <div className="about__card">
          <Logo size={180} />
        </div>
        <div className="about__text">
          <p>A <strong>Saludi</strong> nasceu para apoiar crianças que precisam de um empurrãozinho nos estudos. Com a professora <strong>Salete Gil</strong>, o reforço escolar é feito de forma <strong>individualizada e online</strong>.</p>
          <p>Nosso foco é compreender como cada aluno pensa, retomar o que ficou para trás e devolver a confiança para aprender. Sem pressa, sem comparação, com acolhimento.</p>
          <a className="btn btn--primary" href={waLink()} target="_blank" rel="noreferrer">Conversar no WhatsApp</a>
        </div>
      </div>
    </Section>
  )
}

function Services() {
  return (
    <Section id="servicos" eyebrow="Serviços" title="Tudo o que seu filho precisa para evoluir" tone="section--tint">
      <div className="grid grid--4">
        {SERVICES.map((s) => (
          <article key={s.title} className="card">
            <div className="card__icon">{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}

function Steps() {
  return (
    <Section id="como-funciona" eyebrow="Como funciona" title="Do primeiro contato à confiança em sala de aula">
      <div className="steps">
        {STEPS.map((s) => (
          <div key={s.n} className="step">
            <span className="step__n">{s.n}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Testimonials() {
  return (
    <Section id="depoimentos" eyebrow="Depoimentos" title="Histórias de quem já aprendeu com a gente" tone="section--tint">
      <div className="testimonial">
        <p>Veja os depoimentos de pais e alunos nos destaques do nosso Instagram.</p>
        <a className="btn btn--primary" href={INSTAGRAM} target="_blank" rel="noreferrer">Ver depoimentos no Instagram</a>
      </div>
    </Section>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <Section id="faq" eyebrow="Dúvidas frequentes" title="Perguntas que sempre recebemos">
      <div className="faq">
        {FAQ.map((f, i) => (
          <div key={f.q} className={`faq__item ${open === i ? 'is-open' : ''}`}>
            <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
              {f.q}<span aria-hidden="true">{open === i ? '−' : '+'}</span>
            </button>
            {open === i && <p>{f.a}</p>}
          </div>
        ))}
      </div>
    </Section>
  )
}

function Cta() {
  return (
    <section className="cta" id="contato">
      <div className="container cta__inner">
        <h2>Vamos ajudar seu filho a aprender com prazer?</h2>
        <p>Chame no WhatsApp e tire suas dúvidas, sem compromisso.</p>
        <a className="btn btn--accent btn--lg" href={waLink()} target="_blank" rel="noreferrer">Falar no WhatsApp</a>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="brand brand--light"><Logo size={52} /><span>Saludi<small>Aulas de reforço escolar</small></span></div>
        <nav aria-label="Rodapé">
          {NAV.map((i) => <a key={i.href} href={i.href}>{i.label}</a>)}
        </nav>
        <div className="footer__links">
          <a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram @saludireforcoescolar</a>
          <a href={waLink()} target="_blank" rel="noreferrer">WhatsApp (13) 99196-9276</a>
        </div>
      </div>
      <p className="footer__copy">© {new Date().getFullYear()} Saludi — Salete Gil. Todos os direitos reservados.</p>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Steps />
        <Testimonials />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <a className="wa-float" href={waLink()} target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp">
        <svg viewBox="0 0 24 24" width="30" height="30" fill="#fff" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.2 14.8l-.4-.2-2.4.6.7-2.3-.3-.4A8 8 0 0 1 12 4zm-3 3.5c-.3 0-.7.2-.9.6-.3.5-.6 1.200-.2 2.200.6 1.500 1.900 3 3.600 3.900 1.700.9 2.600.8 3.200.6.600-.2 1.200-.8 1.300-1.400s.1-1 0-1.100l-1.600-.8c-.2-.1-.5 0-.7.2l-.6.7c-.2.2-.4.2-.6.1-.9-.4-1.800-1.200-2.300-2.100-.1-.2 0-.4.100-.5l.5-.6c.1-.2.100-.4 0-.5L9.600 7.800c-.1-.2-.3-.3-.6-.3z"/></svg>
      </a>
    </>
  )
}
