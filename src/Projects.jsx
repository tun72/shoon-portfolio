import { useEffect, useRef, useState } from 'react'
import { FaGithub } from 'react-icons/fa6'
import { LuArrowUpRight, LuChevronDown, LuChevronLeft, LuChevronRight, LuX } from 'react-icons/lu'
import { profile, projects } from './content'
import { revealOnScroll } from './revealOnScroll'

export function Modal({ children, className, onClose }) {
  const popup = useRef(null)
  useEffect(() => {
    const dialog = popup.current
    const trigger = document.activeElement
    dialog.showModal()
    return () => {
      dialog.close()
      trigger?.focus({ preventScroll: true })
    }
  }, [])
  return <dialog ref={popup} className={className} aria-labelledby="detail-title"
    onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose() }}>
    <div className="dialog-inner">
      <button className="round close" aria-label="Close details" onClick={onClose}><LuX /></button>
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
  return <Modal className="project-modal" onClose={onClose}>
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
      <h2 id="detail-title">{project.title}</h2>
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
            onClick={() => setSelected(project)} style={{ '--tint': project.color }}>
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
