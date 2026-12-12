import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, Layers3, Globe2, Sparkles, Download, MapPin, Check, Sun, Moon
} from 'lucide-react'
import { profile, skills, projects, services, education, experience } from './data'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
}
const reveal = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }

function SectionLabel({ children, number }) {
  return <div className="section-label"><span>{number}</span><span>{children}</span></div>
}
function ButtonLink({ href, children, dark = false, download = false }) {
  return <a className={`button ${dark ? 'button-dark' : 'button-light'}`} href={href} download={download || undefined} target={download ? undefined : '_blank'} rel="noreferrer">{children}<ArrowUpRight size={16} /></a>
}
function Header({ dark, setDark }) {
  const [open, setOpen] = useState(false)
  const links = [['About', '#about'], ['Skills', '#skills'], ['Work', '#work'], ['Services', '#services'], ['Contact', '#contact']]
  return <header className="nav-wrap">
    <nav className="nav container">
      <a className="wordmark" href="#home">MADHAV<span>.</span></a>
      <div className="nav-links">{links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</div>
      <div className="nav-actions">
        <button className="theme-toggle" onClick={() => setDark(!dark)} aria-label="Toggle theme">{dark ? <Sun size={17} /> : <Moon size={17} />}</button>
        <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </div>
    </nav>
    {open && <div className="mobile-menu">{links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={16} /></a>)}</div>}
  </header>
}

function ProjectCard({ project }) {
  return <motion.article variants={fadeUp} className="project-card">
    <div className="project-copy">
      <div className="project-meta">
        <span className="project-index">{project.number} / SELECTED WORK</span>
        {project.badge && <span className="project-badge">{project.badge}</span>}
      </div>
      <p className="eyebrow">{project.type}</p>
      <h3>{project.name}<span>.</span></h3>
      <p className="project-description">{project.description}</p>
      <ul className="feature-list">{project.details.map(d => <li key={d}><Check size={15} />{d}</li>)}</ul>
      <div className="tag-list">{project.stack.map(s => <span key={s}>{s}</span>)}</div>
      <div className="project-links">
        {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live preview <ArrowUpRight size={15} /></a>}
        {project.github && <a href={project.github} target="_blank" rel="noreferrer">Source code <Github size={15} /></a>}
      </div>
      <p className="project-note">{project.note}</p>
    </div>
  </motion.article>
}

function App() {
  const [dark, setDark] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const [form, setForm] = useState({ name: '', email: '', type: 'Freelance project', message: '' })
  const [errorMsg, setErrorMsg] = useState('')

  const subject = encodeURIComponent(`Portfolio enquiry — ${form.type}`)
  const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nProject type: ${form.type}\n\n${form.message}`)
  const mailtoUrl = `mailto:${profile.email}?subject=${subject}&body=${body}`
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${subject}&body=${body}`

  const submit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    setErrorMsg('')
    try {
      const accessKey =
        import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'a9881897-da50-4065-9b21-d1e1db33ec7f'
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: form.name,
          email: form.email,
          type: form.type,
          message: form.message,
          subject: `Portfolio enquiry — ${form.type}`,
          from_name: form.name,
          replyto: form.email,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to send')
      }
      setStatus('sent')
      setForm({ name: '', email: '', type: 'Freelance project', message: '' })
    } catch (err) {
      setErrorMsg(err?.message || 'Could not send automatically right now.')
      setStatus('error')
    }
  }

  return <div className={dark ? 'site dark' : 'site'}>
    <Header dark={dark} setDark={setDark} />
    <main>
      <section id="home" className="hero container">
        <div className="hero-topline"><span><i className="status-dot" /> OPEN TO OPPORTUNITIES</span><span>PORTFOLIO / 2026</span></div>
        <motion.div className="hero-content" initial="hidden" animate="visible" variants={reveal}>
          <motion.p variants={fadeUp} className="eyebrow">HELLO, I'M MADHAV DODIYA</motion.p>
          <motion.h1 variants={fadeUp}>I build digital<br /><em>things that matter.</em></motion.h1>
          <motion.div variants={fadeUp} className="hero-bottom">
            <p className="hero-intro">A MERN Stack Developer focused on thoughtful interfaces, useful web applications and SaaS products.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore my work <ArrowDown size={16} /></a>
              <a className="text-link" href="#contact">Let's work together <ArrowUpRight size={16} /></a>
            </div>
          </motion.div>
        </motion.div>
        <div className="hero-foot"><span><MapPin size={14} /> Ahmedabad, India</span><span>REACT · NODE · MONGODB</span></div>
        <div className="hero-orb" aria-hidden="true"><div className="orb-inner">M<span>.</span></div></div>
      </section>

      <section id="about" className="section container about-section">
        <SectionLabel number="01">A LITTLE ABOUT ME</SectionLabel>
        <div className="about-grid">
          <div className="about-image-wrap"><img src="/profile.jpg" alt="Madhav Dodiya portrait" /><span className="image-caption">THE PERSON BEHIND THE CODE</span></div>
          <div className="about-copy">
            <h2>Curious by nature.<br /><em>Builder by choice.</em></h2>
            <p className="lead">I’m Madhav — a developer who enjoys turning ideas into useful digital experiences.</p>
            <p>My focus is on building clean, responsive web applications with React and the MERN stack. I enjoy exploring product ideas, solving practical problems and improving the details that make software feel intuitive.</p>
            <p>I'm currently completing my MCA and looking to contribute to a development team, collaborate with founders, and take on meaningful freelance projects.</p>
            <div className="about-facts"><div><span>01</span><b>MCA</b><small>Final year</small></div><div><span>02</span><b>MERN</b><small>Core stack</small></div><div><span>03</span><b>India</b><small>Based in Ahmedabad</small></div></div>
          </div>
        </div>
      </section>

      <section id="skills" className="section skills-section">
        <div className="container">
          <SectionLabel number="02">TOOLS OF THE TRADE</SectionLabel>
          <div className="section-heading-row"><h2>My toolkit<span>.</span></h2><p>Technologies I use to shape ideas<br />into working products.</p></div>
          <div className="skills-grid">{skills.map((group, i) => <motion.div className="skill-group" key={group.group} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}><div className="skill-number">0{i + 1}</div><h3>{group.group}</h3><div className="skill-items">{group.items.map(item => <span key={item}>{item}</span>)}</div></motion.div>)}</div>
        </div>
      </section>

      <section id="work" className="section container work-section">
        <SectionLabel number="03">SELECTED PROJECTS</SectionLabel>
        <div className="section-heading-row"><h2>Work in<br /><em>progress & practice.</em></h2><p>A selection of product work and<br />hands-on development experience.</p></div>
        <motion.div className="projects-list" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.08 }} variants={reveal}>
          {projects.map((p, i) => <ProjectCard project={p} index={i} key={p.name} />)}
        </motion.div>
      </section>

      <section id="services" className="section services-section">
        <div className="container">
          <SectionLabel number="04">HOW I CAN HELP</SectionLabel>
          <div className="section-heading-row"><h2>Let's make<br /><em>something useful.</em></h2><p>From the first idea to a polished<br />web experience.</p></div>
          <div className="services-grid">{services.map((s, i) => <motion.div className="service-card" key={s.n} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}><span className="service-num">{s.n}</span><div className="service-icon">{[<Code2 />, <Globe2 />, <Layers3 />, <Sparkles />][i]}</div><h3>{s.title}</h3><p>{s.desc}</p><a href="#contact" aria-label={`Enquire about ${s.title}`}><ArrowUpRight /></a></motion.div>)}</div>
        </div>
      </section>

      <section className="section container process-section">
        <SectionLabel number="05">A SIMPLE PROCESS</SectionLabel>
        <div className="process-layout"><h2>Good work<br />starts with<br /><em>good questions.</em></h2><div className="process-list">{[['01', 'Discover', 'Understand the goal, audience and constraints.'], ['02', 'Plan', 'Agree on scope, priorities and a practical approach.'], ['03', 'Build', 'Develop in clear steps and share progress.'], ['04', 'Refine & deliver', 'Test, polish and prepare the final handover.']].map(([n, t, d]) => <div className="process-item" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div><ArrowUpRight size={18} /></div>)}</div></div>
      </section>

      <section id="experience" className="section experience-section">
        <div className="container">
          <SectionLabel number="06">EXPERIENCE</SectionLabel>
          <div className="section-heading-row"><h2>Hands-on<br /><em>work experience.</em></h2><p>Practical industry exposure<br />building full-stack applications.</p></div>
          <div className="timeline">{experience.map((item, i) => <div className="timeline-item" key={item.title}><span className="timeline-date">{item.date}</span><div><h3>{item.title}</h3><b>{item.place}</b><p>{item.desc}</p></div><span className="timeline-index">0{i + 1}</span></div>)}</div>
        </div>
      </section>

      <section id="education" className="section container education-section">
        <SectionLabel number="07">EDUCATION</SectionLabel>
        <div className="section-heading-row"><h2>Academic<br /><em>foundation.</em></h2><p>Degrees and formal training<br />in computer applications.</p></div>
        <div className="timeline">{education.map((item, i) => <div className="timeline-item" key={item.title}><span className="timeline-date">{item.date}</span><div><h3>{item.title}</h3><b>{item.place}</b><p>{item.desc}</p></div><span className="timeline-index">0{i + 1}</span></div>)}</div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="container">
          <SectionLabel number="08">YOUR TURN</SectionLabel>
          <div className="contact-grid">
            <div className="contact-copy"><p className="eyebrow">HAVE A PROJECT IN MIND?</p><h2>Let's build<br /><em>what's next.</em></h2><p className="contact-intro">Have a role, an idea or a project you'd like to discuss? Send me a note. I'd love to hear what you're working on.</p>
              <a className="email-link" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={18} /></a>
              <div className="social-links"><a href={profile.github} target="_blank" rel="noreferrer"><Github /> GitHub <ArrowUpRight size={14} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn <ArrowUpRight size={14} /></a></div>
            </div>
            <form className="contact-form" onSubmit={submit}>
              <label>Your name<input name="name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Name" /></label>
              <label>Email address<input name="email" required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></label>
              <label>What would you like to discuss?<select name="type" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}><option>Freelance project</option><option>Full-time opportunity</option><option>Collaboration</option><option>Something else</option></select></label>
              <label>Tell me a little about it<textarea name="message" required rows="4" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="A few details about your idea..." /></label>
              <button className="button button-dark submit-button" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending...' : 'Send an enquiry'} <ArrowUpRight size={16} />
              </button>
              {status === 'sent' && <p className="form-note is-success">Thanks! Your enquiry has been sent to {profile.email}.</p>}
              {status === 'error' && (
                <p className="form-note is-error">
                  {errorMsg || 'Could not send automatically right now.'} You can{' '}
                  <a href={gmailUrl} target="_blank" rel="noreferrer">open in Gmail</a> or{' '}
                  <a href={mailtoUrl}>use your email app</a> instead.
                </p>
              )}
              <p className="form-note">Enquiries are sent directly to {profile.email}.</p>
            </form>
          </div>
        </div>
      </section>
    </main>
    <footer className="footer container"><a className="wordmark" href="#home">MADHAV<span>.</span></a><p>Designed & built with care.</p><span>© {new Date().getFullYear()} Madhav Dodiya</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    {showTop && (
      <button
        type="button"
        className="scroll-top-btn"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <ArrowUp size={16} />
      </button>
    )}
  </div>
}

export default App
