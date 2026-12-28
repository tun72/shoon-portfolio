import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { FaGithub } from 'react-icons/fa6'
import { LuArrowUpRight, LuChevronDown, LuChevronLeft, LuChevronRight, LuX } from 'react-icons/lu'
import { profile, projects } from './content'
import { revealOnScroll } from './revealOnScroll'
import './dialog.css'

export function Modal({ children, className, title, onClose }) {
  const popup = useRef(null)
  const content = useRef(null)
  useLayoutEffect(() => {
    const dialog = popup.current
    const scroller = content.current
    const trigger = document.activeElement
    const { scrollX, scrollY } = window
    document.documentElement.classList.add('modal-open')
    window.scrollTo(scrollX, scrollY) // Stop any in-flight smooth anchor navigation.
    dialog.showModal()

    // Mobile Safari can pass single-finger drags at scroll boundaries to the page.
    let lastY
    function startDrag(event) {
      lastY = event.touches[0].clientY
    }
    function containDrag(event) {
      if (event.touches.length !== 1 || window.visualViewport?.scale > 1) return
      const y = event.touches[0].clientY
      const movingUp = y < lastY
      lastY = y
      const atEdge = movingUp
        ? scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1
        : scroller.scrollTop <= 0
      if (event.cancelable && (!scroller.contains(event.target) || atEdge)) event.preventDefault()
    }
    dialog.addEventListener('touchstart', startDrag, { passive: true })
    dialog.addEventListener('touchmove', containDrag, { passive: false })
    return () => {
      dialog.removeEventListener('touchstart', startDrag)
      dialog.removeEventListener('touchmove', containDrag)
      dialog.close()
      trigger?.focus({ preventScroll: true })
      window.scrollTo(scrollX, scrollY)
      document.documentElement.classList.remove('modal-open')
    }
  }, [])
  return <dialog ref={popup} className={className} aria-labelledby="detail-title" closedby="none"
    onCancel={event => event.preventDefault()}>
    <div className="dialog-title">
      <h2 id="detail-title">{title}</h2>
      <button className="round close" type="button" aria-label="Close details" onClick={onClose}><LuX /></button>
    </div>
    <div ref={content} className="dialog-inner" tabIndex={0} role="region" aria-labelledby="detail-title">
      {children}
    </div>
  </dialog>
}

function screenPath(project, index) {
  return './images/projects/' + project.slug + '-' + (index + 1) + '.png'
}

function ProjectDetails({ project, onClose }) {
  const [index, setIndex] = useState(0)
  const count = project.screens.length
  const move = step => setIndex(i => (i + step + count) % count)
  return <Modal className="project-modal" title={project.title} onClose={onClose}>
    <figure className="gallery" style={{ '--tint': project.color }}>
      <a className="screen" href={screenPath(project, index)} target="_blank" rel="noreferrer"
        aria-label="Open full-size screenshot in a new tab">
        <img key={index} src={screenPath(project, index)} alt={project.screens[index]} />
      </a>
      <figcaption>
        <span aria-live="polite">{index + 1} / {count} · {project.screens[index]}</span>
        <button className="round" aria-label="Previous screenshot" onClick={() => move(-1)}><LuChevronLeft /></button>
        <button className="round" aria-label="Next screenshot" onClick={() => move(1)}><LuChevronRight /></button>
      </figcaption>
    </figure>
    <div className="project-story">
      <p>{project.summary}</p><p>{project.detail}</p>
      <ul className="tools" aria-label="Technologies">{project.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
      <a href={profile.github + '/' + project.slug} className="button primary" target="_blank" rel="noreferrer">
        <FaGithub />View on GitHub <LuArrowUpRight />
      </a>
    </div>
  </Modal>
}

const categories = ['All', ...new Set(projects.map(p => p.category))]
const initialCount = 6

export function Projects() {
  const [filter, setFilter] = useState('All')
  const [expanded, setExpanded] = useState(false)
  const [selected, setSelected] = useState(null)
  const visible = filter === 'All' ? projects : projects.filter(p => p.category === filter)
  const grid = useRef(null)
  useEffect(() => {
    if (expanded) grid.current.children[initialCount]?.focus({ preventScroll: true })
  }, [expanded])

  return <section className="block projects" id="projects" aria-label="Projects">
    <div className="wrap">
      <div className="project-heading" ref={revealOnScroll}>
        <h2>My projects</h2>
        <div className="filters" role="group" aria-label="Project categories">
          {categories.map(name => <button key={name} aria-pressed={name === filter}
            onClick={() => { setFilter(name); setExpanded(false) }}>{name}</button>)}
        </div>
      </div>
      <div className="project-grid" ref={grid}>
        {visible.slice(0, expanded ? visible.length : initialCount).map(project =>
          <button key={project.slug} className="project" aria-haspopup="dialog" ref={revealOnScroll}
            onClick={event => {
              event.currentTarget.focus({ preventScroll: true })
              setSelected(project)
            }} style={{ '--tint': project.color }}>
            <span className="preview"><img src={screenPath(project, 0)} alt="" loading="lazy" /></span>
            <span className="project-label">{project.title}<LuArrowUpRight /></span>
            <span className="tech">{project.tools.slice(0, 3).join(' · ')}</span>
          </button>)}
      </div>
      {!expanded && visible.length > initialCount &&
        <button className="button outline load" onClick={() => setExpanded(true)}>Load more <LuChevronDown /></button>}
      {selected && <ProjectDetails project={selected} onClose={() => setSelected(null)} />}
    </div>
  </section>
}
