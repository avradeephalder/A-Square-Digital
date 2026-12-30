import { useEffect, useRef, useState } from 'react'
import { services } from '../content.js'
import { servicePath, briefPath } from '../pages.js'
import { Icon, Wordmark } from './Graphics'

const links = [
  ['services', 'Services'],
  ['clients', 'Clients'],
  ['about', 'About'],
  ['faq', 'FAQs'],
]

export function Header({ home }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [small, setSmall] = useState(false)
  const header = useRef(null)
  const button = useRef(null)
  const menu = useRef(null)

  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id)).filter(Boolean)
    let frame
    const update = () => {
      const y = Math.max(window.scrollY, 0)
      const height = window.innerHeight
      const length = Math.max(1, document.documentElement.scrollHeight - height)
      const current = sections.find((section) => {
        const rect = section.getBoundingClientRect()
        return rect.top <= height * 0.32 && rect.bottom > height * 0.32
      })
      setSmall(y > 25)
      setActive(current?.id || '')
      header.current.style.setProperty('--read', Math.min(y / length, 1))
    }
    const request = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    const resize = new ResizeObserver(request)
    resize.observe(document.body)
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    update()
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const media = window.matchMedia('(max-width:760px)')
    const close = () => setOpen(false)
    const outside = (e) => {
      if (!header.current.contains(e.target)) close()
    }
    const escape = (e) => {
      if (e.key === 'Escape') {
        close()
        button.current.focus()
      }
    }
    media.addEventListener('change', close)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    return () => {
      media.removeEventListener('change', close)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  function toggle(event) {
    if (!open && event.detail === 0) {
      requestAnimationFrame(() => menu.current?.querySelector('a')?.focus())
    }
    setOpen(!open)
  }

  return (
    <header
      id="topbar"
      ref={header}
      className={[small ? 'scrolled' : '', open ? 'open' : ''].join(' ')}
      onClick={(event) => {
        if (event.target.closest('a')) setOpen(false)
      }}
    >
      <div className="wrap nav-wrap">
        <Wordmark home={home} />
        <nav aria-label="Main" id="nav" ref={menu}>
          {links.map(([id, title]) => (
            <a
              key={id}
              href={(home ? '#' : '/#') + id}
              aria-current={id === active ? 'location' : undefined}
            >
              {title}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <a href="#contact" className="talk">
            Let’s talk <Icon name="chat" />
          </a>
          <button
            type="button"
            id="burger"
            ref={button}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-controls="nav"
            aria-expanded={open}
            onClick={toggle}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      <div className="read-progress" aria-hidden="true" />
    </header>
  )
}

export function Footer({ home, still, onToggle }) {
  return (
    <footer>
      <div className="site-index" role="navigation" aria-label="Services and tools">
        {services.map((service) => (
          <a key={service.id} href={servicePath(service.id)}>
            {service.name}
          </a>
        ))}
        <a href={briefPath}>
          Free website brief builder <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="wrap">
        <Wordmark full home={home} />
        <span suppressHydrationWarning>© {new Date().getFullYear()} A² Digital</span>
        <div className="foot-links">
          <button type="button" id="motion" onClick={onToggle} aria-pressed={still}>
            {still ? 'Resume motion' : 'Pause motion'}
          </button>
          <a href="#home">Back to top</a>
        </div>
      </div>
    </footer>
  )
}
