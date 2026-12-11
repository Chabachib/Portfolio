'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { navigation, profile } from '@/lib/portfolio'

export default function Nav({ home = true }: { home?: boolean }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const media = window.matchMedia('(min-width: 821px)')
    const onChange = () => { if (media.matches) setOpen(false) }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const menu = dialog.current
    if (!open || !menu) return
    const previousOverflow = document.body.style.overflow
    menu.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      menu.close()
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  useEffect(() => {
    if (!home) return
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id) })
    }, { rootMargin: '-35% 0px -55% 0px' })
    ;['top', ...navigation.map((link) => link.id)].forEach((id) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [home])

  const links = navigation.map((link) => (
    <a key={link.id} href={`${home ? '' : '/'}#${link.id}`} onClick={() => setOpen(false)} aria-current={home && active === link.id ? 'location' : undefined}>
      {link.label}
    </a>
  ))

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <nav className="nav" aria-label="Main navigation">
        <Link className="wordmark" href={home ? '#top' : '/'}>{profile.name}</Link>
        <div className="nav-links">
          {links}
          <a className="nav-resume" href={profile.resume} target="_blank" rel="noopener noreferrer">Résumé</a>
        </div>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(true)}>Menu</button>
      </nav>

      <dialog className="mobile-menu" id="mobile-navigation" ref={dialog} aria-label="Navigation menu" onCancel={() => setOpen(false)} onClose={() => setOpen(false)}>
        <div className="mobile-menu-header">
          <Link className="wordmark" href={home ? '#top' : '/'} onClick={() => setOpen(false)}>{profile.name}</Link>
          <button className="menu-toggle" type="button" onClick={() => setOpen(false)}>Close</button>
        </div>
        <nav className="mobile-menu-links" aria-label="Mobile navigation">
          {links}
          <a href={profile.resume} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Résumé</a>
        </nav>
      </dialog>
    </header>
  )
}
