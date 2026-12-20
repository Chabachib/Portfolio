'use client'

import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { projects } from '@/lib/projects'

const HOVER_DELAY = 120 // ms the pointer rests on a panel before it opens

// Desktop: a row of panels where one is open at a time (hover, focus or click
// opens another). Narrow screens: every project is shown open, stacked.
export default function Work() {
  const [openIndex, setOpenIndex] = useState(0)
  const [stacked, setStacked] = useState(false)
  const hoverTimer = useRef<number | undefined>(undefined)
  const hoverTarget = useRef<number | null>(null)
  const lastPoint = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    const media = window.matchMedia('(max-width: 1100px)')
    const onChange = () => setStacked(media.matches)
    onChange()
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => () => window.clearTimeout(hoverTimer.current), [])

  // Panels change width as they open, so they slide under a resting pointer and
  // the browser reports enter/move events without the mouse moving. Only a move
  // to a new position counts as hover, and only after a short rest, so the row cannot
  // flip back and forth between two panels.
  function onPointerMove(index: number, event: PointerEvent) {
    if (event.pointerType === 'touch') return
    const last = lastPoint.current
    lastPoint.current = { x: event.clientX, y: event.clientY }
    if (last && last.x === event.clientX && last.y === event.clientY) return
    if (hoverTarget.current === index) return
    hoverTarget.current = index
    window.clearTimeout(hoverTimer.current)
    hoverTimer.current = window.setTimeout(() => setOpenIndex(index), HOVER_DELAY)
  }

  function onPointerLeaveRow() {
    hoverTarget.current = null
    lastPoint.current = null
    window.clearTimeout(hoverTimer.current)
  }

  function open(index: number) {
    window.clearTimeout(hoverTimer.current)
    hoverTarget.current = index
    setOpenIndex(index)
  }

  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="split work-header">
          <h2 id="work-title">Selected work</h2>
          <p>Seven projects from university, internships and my own time. Open a panel to read about it. Some also link to the code or the paper.</p>
        </div>
        <ul className="panels" onPointerLeave={onPointerLeaveRow}>
          {projects.map((project, index) => {
            const isOpen = stacked || index === openIndex
            const contentId = `project-${project.slug}`
            return (
              <li
                key={project.slug}
                className={`panel${isOpen ? ' is-open' : ''}`}
                onPointerMove={(event) => onPointerMove(index, event)}
              >
                {project.image && <img className="panel-image" src={project.image.src} alt={project.image.alt} width={project.image.width} height={project.image.height} loading="lazy" />}
                <button
                  className="panel-toggle"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  onClick={() => open(index)}
                  onFocus={() => open(index)}
                  hidden={stacked}
                >
                  <span>{project.title}</span>
                </button>
                <div className="panel-content" id={contentId} inert={!isOpen}>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  {project.links.length > 0 && <div className="panel-links">
                    {project.links.map((link) => (
                      <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
                        {link.url.includes('github.com') ? 'Code on GitHub' : link.label}
                      </a>
                    ))}
                  </div>}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
