import { Fragment, useEffect, useRef, useState } from 'react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import {
  LuArrowDown, LuArrowRight, LuArrowUp, LuArrowUpRight, LuBraces, LuBriefcaseBusiness,
  LuCalendarDays, LuChartNoAxesCombined, LuCheck, LuCodeXml, LuCopy, LuDatabase, LuDownload,
  LuGraduationCap, LuLayers, LuMail, LuMapPin, LuMenu, LuMoon, LuPanelsTopLeft, LuSend, LuSun, LuX,
} from 'react-icons/lu'
import { profile, qualifications, services, skills } from './content'
import { Modal, Projects } from './Projects'
import { emailDraft } from './mail'
import { revealOnScroll } from './revealOnScroll'

const sections = ['About', 'Skills', 'Services', 'Qualifications', 'Projects']
const channels = [
  { name: 'GitHub', label: '@ShoonLH', href: profile.github, Icon: FaGithub },
  { name: 'LinkedIn', label: profile.name, href: profile.linkedin, Icon: FaLinkedinIn },
  { name: 'Email', label: profile.email, href: 'mailto:' + profile.email, Icon: LuMail },
]

function Wordmark() {
  return <a className="wordmark" href="#about" aria-label="Shoon Lae Htoo, back to top">
    <img src="./mark.svg" alt="" width="35" height="35" />Shoon<span>.</span>
  </a>
}

function ThemeToggle() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme)
  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  function applyTheme(value) {
    document.documentElement.dataset.theme = value
    document.querySelector('meta[name="theme-color"]').content = value === 'dark' ? '#0c1220' : '#ffffff'
    setTheme(value)
  }

  useEffect(() => {
    const system = window.matchMedia('(prefers-color-scheme: dark)')
    function followSystem() {
      try {
        if (localStorage.getItem('portfolio-theme')) return
      } catch {}
      applyTheme(system.matches ? 'dark' : 'light')
    }
    system.addEventListener('change', followSystem)
    return () => system.removeEventListener('change', followSystem)
  }, [])

  function toggleTheme() {
    applyTheme(nextTheme)
    try { localStorage.setItem('portfolio-theme', nextTheme) } catch {}
  }

  const label = 'Switch to ' + nextTheme + ' mode'
  return <button className="round theme-toggle" type="button" aria-label={label} title={label} onClick={toggleTheme}>
    {nextTheme === 'dark' ? <LuMoon /> : <LuSun />}
  </button>
}

function Header() {
  const [active, setActive] = useState('about')
  const [open, setOpen] = useState(false)
  const nav = useRef(null)
  const toggle = useRef(null)
  const progress = useRef(null)

  useEffect(() => {
    const elements = [...document.querySelectorAll('main > section')]
    const bar = progress.current
    let frame, range, positions, lastSection, lastPercent
    function update() {
      frame = null
      const y = window.scrollY
      const fraction = range > 0 ? Math.max(0, Math.min(1, y / range)) : 0
      const current = positions.findLast(section => section.start <= y)?.id || 'about'
      const percent = Math.round(fraction * 100)
      bar.style.setProperty('--progress', fraction)
      if (percent !== lastPercent) bar.setAttribute('aria-valuenow', percent)
      if (current !== lastSection) setActive(current)
      lastSection = current
      lastPercent = percent
    }
    function scheduleUpdate() {
      frame ??= requestAnimationFrame(update)
    }
    // Read layout only when the viewport, filters or section heights change.
    function measure() {
      const height = window.innerHeight
      range = document.documentElement.scrollHeight - height
      positions = elements.map(el => ({ id: el.id, start: el.offsetTop - height * .33 }))
      scheduleUpdate()
    }
    measure()
    const resize = new ResizeObserver(measure)
    resize.observe(document.body)
    elements.forEach(el => resize.observe(el))
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      resize.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', measure)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const outside = event => {
      if (!nav.current.contains(event.target)) setOpen(false)
    }
    function escape(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current.focus()
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  return <header className="header">
    <div className="scroll-progress" ref={progress} role="progressbar" aria-label="Page scroll progress"
      aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" />
    <nav className="wrap navigation" ref={nav} aria-label="Main" onClick={event => {
      if (event.target.closest('a')) setOpen(false)
    }}>
      <Wordmark />
      <button ref={toggle} className="menu-toggle round" aria-expanded={open} aria-controls="main-nav"
        aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        {open ? <LuX /> : <LuMenu />}
      </button>
      <div id="main-nav" className={open ? 'nav-links is-open' : 'nav-links'}>
        {sections.map(name => <a key={name} href={'#' + name.toLowerCase()}
          aria-current={active === name.toLowerCase() ? 'location' : undefined}>{name}</a>)}
      </div>
      <div className="nav-actions">
        <a href="#contact" className="button primary contact-link">Contact me <LuArrowUpRight /></a>
        <ThemeToggle />
      </div>
    </nav>
  </header>
}

function Socials() {
  return <div className="socials">
    {channels.map(({ name, href, Icon }) =>
      <a key={name} className="round" href={href} aria-label={name}
        target={name === 'Email' ? undefined : '_blank'} rel="noreferrer"><Icon /></a>)}
  </div>
}

function Portrait() {
  return <div className="portrait">
    {/* Match the blue studio backdrop to the page palette, keeping the original JPEG intact. */}
    <svg aria-hidden="true" width="0" height="0" style={{position: 'absolute'}}>
      <filter id="studio-light" colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
        <feColorMatrix type="matrix" values="0 0 0 0 .855  0 0 0 0 .90  0 0 0 0 .976  -3.5 0 3.5 0 -.47" />
        <feComposite in2="SourceGraphic" operator="over" />
      </filter>
    </svg>
    <div className="portrait-frame">
      <img className="portrait-photo" src="./images/shoon-lae-htoo.jpg" width="600" height="800"
        alt="Portrait of Shoon Lae Htoo" fetchPriority="high" />
    </div>
    <span className="code-tile code-tag" aria-hidden="true"><LuCodeXml /></span>
    <span className="code-tile code-braces" aria-hidden="true"><LuBraces /></span>
    <span className="availability"><i />Open to work</span>
  </div>
}

function About() {
  return <section id="about" className="hero" aria-labelledby="name">
    <div className="wrap hero-inner">
      <div className="intro">
        <p className="hello">Hello, I’m <span aria-hidden="true">👋</span></p>
        <h1 id="name">{profile.name.split(' ').map((word, index) =>
          <Fragment key={index}>{index > 0 && ' '}<span style={{ '--index': index }}>{word}</span></Fragment>
        )}</h1>
        <p className="role">{profile.role}</p>
        <p className="summary">I’m a final-year computer science student in Myanmar. I build web applications and machine learning tools with <strong>Java</strong>, <strong>Python</strong> and <strong>C#</strong>.</p>
        <div className="actions">
          <a className="button primary" href="#projects">View projects <LuArrowDown /></a>
          <a className="button outline" href={profile.resume} download="shoon-lae-htoo-cv.pdf">Download CV <LuDownload /></a>
        </div>
        <Socials />
      </div>
      <Portrait />
    </div>
    <a className="scroll-hint" href="#skills"><span className="mouse" aria-hidden="true" />Scroll down</a>
  </section>
}

function SectionTitle({ title, sub }) {
  return <div className="section-title" ref={revealOnScroll}>
    <h2>{title}</h2><p>{sub}</p>
  </div>
}

const skillIcons = [LuPanelsTopLeft, LuBraces, LuDatabase, LuChartNoAxesCombined]
function Skills() {
  return <section className="block tint" id="skills" aria-label="Skills">
    <div className="wrap">
      <SectionTitle title="Skills" sub="Languages, frameworks and tools I work with" />
      <div className="skill-grid">
        {skills.map(({ title, items }, i) => {
          const Icon = skillIcons[i]
          return <article className="skill" key={title} ref={revealOnScroll}>
            <h3><Icon />{title}</h3>
            <ul>{items.map((item, index) => <li key={item} style={{ '--index': index }}>{item}</li>)}</ul>
          </article>
        })}
      </div>
    </div>
  </section>
}

const serviceIcons = [LuCodeXml, LuDatabase, LuLayers]
function Services() {
  const [selected, setSelected] = useState(null)
  return <section className="block" id="services" aria-label="Services">
    <div className="wrap">
      <SectionTitle title="Services" sub="What I can build for your team" />
      <div className="service-grid">
        {services.map((service, index) => {
          const Icon = serviceIcons[index]
          return <button key={service.title} className={'service tone-' + index} ref={revealOnScroll}
            onClick={event => {
              event.currentTarget.focus({ preventScroll: true })
              setSelected(index)
            }} aria-haspopup="dialog">
            <Icon className="service-icon" />
            <span className="service-title">{service.title}</span>
            <span className="more">View more <LuArrowRight /></span>
          </button>
        })}
      </div>
      {selected !== null && <Modal title={services[selected].title} className={'service-modal tone-' + selected} onClose={() => setSelected(null)}>
        <p>{services[selected].intro}</p>
        <ul>{services[selected].examples.map(example => <li key={example}>
          <LuCheck />{example}
        </li>)}</ul>
      </Modal>}
    </div>
  </section>
}

function Qualifications() {
  const [view, setView] = useState('Education')
  return <section className="block tint" id="qualifications" aria-label="Qualifications">
    <div className="wrap">
      <SectionTitle title="Qualifications" sub="My education and project experience" />
      <div className="qual-switch" role="group" aria-label="Qualification views" ref={revealOnScroll}>
        {Object.keys(qualifications).map(name =>
          <button key={name} aria-pressed={name === view} onClick={() => setView(name)}>
            {name === 'Education' ? <LuGraduationCap /> : <LuBriefcaseBusiness />}{name}
          </button>)}
      </div>
      <div className="timeline" aria-live="polite">
        {qualifications[view].map(item => <article key={item.title} ref={revealOnScroll}>
          <span className="date"><LuCalendarDays />{item.date}</span>
          <div>
            <h3>{item.title}</h3>
            <span>{item.subtitle}</span>
            <p>{item.detail}</p>
          </div>
        </article>)}
      </div>
    </div>
  </section>
}

function ContactForm() {
  const [notice, setNotice] = useState('')
  function prepare(event) {
    event.preventDefault()
    const url = emailDraft(Object.fromEntries(new FormData(event.currentTarget)))
    setNotice('If your email app didn’t open, copy my address and paste your message into a new email.')
    window.location.href = url
  }
  function validate(event) {
    const field = event.target
    field.setCustomValidity(field.value && !field.value.trim() ? 'Please enter more than spaces.' : '')
    setNotice('')
  }
  return <form className="contact-form" onSubmit={prepare} onInput={validate} ref={revealOnScroll}>
    <label>Your name<input name="name" autoComplete="name" placeholder="Name" maxLength="90" required /></label>
    <label>Email address<input name="reply" type="email" autoComplete="email" placeholder="you@company.com" maxLength="254" required /></label>
    <label>Message<textarea name="message" rows={5} placeholder="Tell me about the role or project" maxLength="1500" required /></label>
    <div className="form-actions">
      <button className="button primary" type="submit">Open email draft <LuSend /></button>
      <p>Review and send in your email app.</p>
    </div>
    <p className="notice" role="status">{notice}</p>
  </form>
}

function Contact() {
  const [status, setStatus] = useState('')
  const reset = useRef()
  useEffect(() => () => clearTimeout(reset.current), [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('Email address copied')
    } catch {
      setStatus('Select the address above to copy it manually.')
    }
    clearTimeout(reset.current)
    reset.current = setTimeout(() => setStatus(''), 3500)
  }
  return <section className="block" id="contact" aria-label="Contact">
    <div className="wrap">
      <SectionTitle title="Get in touch" sub="I’m open to junior software engineering roles and internships." />
      <div className="contact-grid">
        <div className="contact-list" ref={revealOnScroll}>
          {[...channels].reverse().map(({ name, href, label, Icon }) =>
            <div className="channel" key={name}>
              <a href={href} target={name === 'Email' ? undefined : '_blank'} rel="noreferrer">
                <span className="channel-icon"><Icon /></span>
                <span><strong>{name}</strong><span>{label}</span></span>
                {name !== 'Email' && <LuArrowUpRight />}
              </a>
              {name === 'Email' && <>
                <button className="copy" aria-label="Copy email address" onClick={copy}>
                  {status.startsWith('Email') ? <LuCheck /> : <LuCopy />}
                </button>
                <span className="copy-result" role="status">{status}</span>
              </>}
            </div>)}
          <p className="location"><LuMapPin />Myanmar</p>
        </div>
        <ContactForm />
      </div>
    </div>
  </section>
}

export default function App() {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Header />
    <main id="main">
      <About />
      <Skills />
      <Services />
      <Qualifications />
      <Projects />
      <Contact />
    </main>
    <footer className="tint">
      <div className="wrap footer-content" ref={revealOnScroll}>
        <Wordmark />
        <nav aria-label="Footer"><a href="#about">About</a><a href="#services">Services</a><a href="#projects">Projects</a></nav>
        <Socials />
        <div className="footer-baseline">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href="#about">Back to top <LuArrowUp /></a>
        </div>
      </div>
    </footer>
  </>
}
