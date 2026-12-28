import { useEffect, useState } from 'react'
import {
  profile, about, skills, experience, pipeline, genaiConcepts, projects, awards,
} from './data.js'

const NAV = [
  ['about', 'About'],
  ['experience', 'Experience'],
  ['genai', 'GenAI'],
  ['projects', 'Projects'],
  ['awards', 'Awards'],
  ['contact', 'Contact'],
]

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function Section({ id, index, title, kicker, children }) {
  return (
    <section id={id} className="section reveal">
      <header className="section-head">
        <span className="section-index">{String(index).padStart(2, '0')} //</span>
        <h2>{title}</h2>
        {kicker && <p className="kicker">{kicker}</p>}
      </header>
      {children}
    </section>
  )
}

function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="nav">
      <a href="#top" className="logo">
        <span className="accent">&gt;</span> {profile.handle}
        <span className="cursor">_</span>
      </a>
      <button className="menu" aria-label="Menu" onClick={() => setOpen(!open)}>
        {open ? '×' : '≡'}
      </button>
      <ul className={open ? 'open' : ''}>
        {NAV.map(([id, label], i) => (
          <li key={id}>
            <a href={`#${id}`} onClick={() => setOpen(false)}>
              <span className="nav-num">0{i + 1}.</span>
              {label}
            </a>
          </li>
        ))}
        <li>
          <a className="btn btn-small" href={profile.resume} target="_blank" rel="noreferrer">
            Resume
          </a>
        </li>
      </ul>
    </nav>
  )
}

const BOOT = [
  ['$ repo2doc analyze <github-url>', ''],
  ['  scan', 'drop node_modules, binaries, lock files'],
  ['  parse', 'tree-sitter → py · js · ts · java'],
  ['  embed', 'class/function chunks → 1024-d vectors'],
  ['  prompt', 'gpt-5.1 · temp 0.1 · ≤ 7,000 tokens'],
  ['  ground', 'verify every cited symbol ✓'],
  ['  export', 'docs.pdf · docs.docx'],
]

function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero-text">
        <p className="eyebrow">
          <span className="dot" /> {profile.role} · IIIT-Delhi · ex-EY AI & Data
        </p>
        <h1>
          Hi, I'm <span className="accent">{profile.name}</span>.
          <br />
          {profile.tagline}
        </h1>
        <p className="lead">{profile.intro}</p>
        <div className="cta">
          <a className="btn" href="#genai">View GenAI work</a>
          <a className="btn btn-ghost" href="#contact">Reach out</a>
          <a className="link" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a className="link" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>
      </div>
      <div className="terminal" aria-hidden="true">
        <div className="terminal-bar">
          <i /><i /><i /> <span>zsh — repo2doc</span>
        </div>
        <pre>
          {BOOT.map(([k, v], i) => (
            <div className="line" style={{ animationDelay: `${0.35 * i}s` }} key={k}>
              <span className={i === 0 ? 'accent' : 'muted'}>{k}</span>
              {v && <span className="ok"> {v}</span>}
            </div>
          ))}
        </pre>
      </div>
    </header>
  )
}

function About() {
  return (
    <Section id="about" index={1} title="About" kicker="Academic timeline, interests and toolkit">
      <div className="about-grid">
        <div>
          {about.paragraphs.map((p) => <p key={p.slice(0, 20)} className="prose">{p}</p>)}
          <h3 className="sub">Interests</h3>
          <div className="chips">
            {about.interests.map((x) => <span className="chip" key={x}>{x}</span>)}
          </div>
        </div>
        <ol className="timeline">
          {about.timeline.map((t) => (
            <li key={t.what}>
              <span className="when">{t.when}</span>
              <strong>{t.what}</strong>
              <span>{t.where}</span>
              <span className="badge">{t.note}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="skills">
        {skills.map((s) => (
          <div className="skill-group" key={s.group}>
            <h4>{s.group}</h4>
            <div className="chips">
              {s.items.map((x) => <span className="chip" key={x}>{x}</span>)}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Experience() {
  return (
    <Section id="experience" index={2} title="Experience">
      {experience.map((e) => (
        <article className="card exp" key={e.org}>
          <div className="exp-head">
            <div>
              <h3>{e.role}</h3>
              <p className="accent">{e.org}</p>
            </div>
            <span className="when">{e.when}</span>
          </div>
          <p className="muted">
            {e.project} · {e.team} ·{' '}
            <a href={e.certificate} target="_blank" rel="noreferrer">Certificate ↗</a>
          </p>
          <ul className="points">
            {e.points.map((p) => <li key={p.slice(0, 24)}>{p}</li>)}
          </ul>
          <div className="chips">{e.stack.map((x) => <span className="chip" key={x}>{x}</span>)}</div>
        </article>
      ))}
    </Section>
  )
}

function GenAI() {
  return (
    <Section
      id="genai"
      index={3}
      title="Featured: Repo-to-Doc"
      kicker="An AI-powered code documentation generator — and the generative-AI ideas inside it"
    >
      <p className="prose wide">
        Point it at a GitHub repository or ZIP and it reads the code, understands its structure,
        and has an LLM write project, architecture, module, API, setup, usage and dependency
        documentation. Then it does the important part: it checks that every file, function and
        endpoint the model mentions actually exists, and makes the model fix it when it doesn't.
      </p>

      <ol className="pipeline">
        {pipeline.map((p, i) => (
          <li key={p.step}>
            <span className="step-num">{String(i + 1).padStart(2, '0')}</span>
            <strong>{p.step}</strong>
            <span>{p.detail}</span>
          </li>
        ))}
      </ol>

      <h3 className="sub">GenAI concepts in this project</h3>
      <div className="concepts">
        {genaiConcepts.map((c) => (
          <article className="card concept" key={c.name}>
            <h4>{c.name}</h4>
            <p className="what">{c.what}</p>
            <p className="how"><span className="accent">In Repo-to-Doc →</span> {c.how}</p>
            <code>{c.where}</code>
          </article>
        ))}
      </div>
    </Section>
  )
}

function Projects() {
  return (
    <Section id="projects" index={4} title="Selected Projects">
      <div className="projects">
        {projects.map((p) => (
          <article className="card project" key={p.title}>
            <div className="project-top">
              <span className="when">{p.when}</span>
              <a href={p.link} target="_blank" rel="noreferrer" aria-label={`${p.title} on GitHub`}>GitHub ↗</a>
            </div>
            <h3>{p.title}</h3>
            <p className="muted small">{p.meta}</p>
            <ul className="points">{p.points.map((x) => <li key={x.slice(0, 24)}>{x}</li>)}</ul>
            <div className="chips">{p.stack.map((x) => <span className="chip" key={x}>{x}</span>)}</div>
          </article>
        ))}
      </div>
    </Section>
  )
}

function Awards() {
  return (
    <Section id="awards" index={5} title="Awards & Achievements">
      <div className="awards">
        {awards.map((a) => (
          <div className="card award" key={a.title}>
            <span className="trophy">★</span>
            <div>
              <h4>{a.title}</h4>
              <p className="muted">{a.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Contact() {
  const [status, setStatus] = useState('idle')
  const key = import.meta.env.VITE_WEB3FORMS_KEY

  async function onSubmit(e) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    if (!key) {
      const subject = encodeURIComponent(`Portfolio message from ${form.get('name')}`)
      const body = encodeURIComponent(`${form.get('message')}\n\n— ${form.get('name')} (${form.get('email')})`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      return
    }
    setStatus('sending')
    form.append('access_key', key)
    form.append('subject', `Portfolio message from ${form.get('name')}`)
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: form })
      const json = await res.json()
      setStatus(json.success ? 'sent' : 'error')
      if (json.success) e.target.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <Section id="contact" index={6} title="Contact" kicker="Open to internships, research and interesting problems">
      <div className="contact-grid">
        <div>
          <p className="prose">
            The fastest way to reach me is email. I usually reply within a day.
          </p>
          <ul className="contact-list">
            <li><span className="muted">email</span><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><span className="muted">github</span><a href={profile.github} target="_blank" rel="noreferrer">anandraj095</a></li>
            <li><span className="muted">linkedin</span><a href={profile.linkedin} target="_blank" rel="noreferrer">anand-raj</a></li>
            <li><span className="muted">location</span><span>{profile.location}</span></li>
          </ul>
        </div>
        <form className="card form" onSubmit={onSubmit}>
          <label>Name<input name="name" required autoComplete="name" /></label>
          <label>Email<input name="email" type="email" required autoComplete="email" /></label>
          <label>Message<textarea name="message" rows="5" required /></label>
          <input type="checkbox" name="botcheck" className="hidden" tabIndex="-1" autoComplete="off" />
          <button className="btn" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          {status === 'sent' && <p className="ok">Message sent — thank you!</p>}
          {status === 'error' && <p className="err">Something went wrong. Please email me directly.</p>}
        </form>
      </div>
    </Section>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <div className="grid-bg" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <GenAI />
        <Projects />
        <Awards />
        <Contact />
      </main>
      <footer className="footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span className="muted">Built with React + Vite · Deployed on Vercel</span>
      </footer>
    </>
  )
}
