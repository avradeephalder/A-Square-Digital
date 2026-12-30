import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { clients } from '../clients.js'
import { slidePosition, wrapIndex } from '../carousel.js'
import { Icon } from './Graphics'

const count = clients.length
const interval = 4900

function Slide({ index, position, onPick }) {
  const { name, image } = clients[index]
  const current = position === 0
  const ref = useRef(null)
  const last = useRef(position)
  // Move the wrapping item to the new edge without flying across the selected logo.
  useLayoutEffect(() => {
    const node = ref.current
    if (Math.abs(position - last.current) > Math.floor(count / 2)) {
      node.style.transition = 'none'
      node.style.opacity = '0'
      node.getBoundingClientRect()
      node.style.removeProperty('transition')
      node.style.removeProperty('opacity')
    }
    last.current = position
  }, [position])
  return (
    <div
      className="client"
      ref={ref}
      data-pos={position}
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${count}`}
    >
      <button
        type="button"
        aria-label={'Feature ' + name}
        aria-pressed={current}
        tabIndex={current ? 0 : -1}
        onClick={(event) => onPick(index, event)}
      >
        <img
          src={image}
          width="250"
          height="250"
          alt={name}
          decoding="async"
          loading="lazy"
          draggable={false}
        />
      </button>
    </div>
  )
}

export default function Clients({ still }) {
  const [current, setCurrent] = useState(Math.floor(count / 2))
  const [visible, setVisible] = useState(false)
  const [inBackground, setInBackground] = useState(false)
  const [hover, setHover] = useState(false)
  const [focused, setFocused] = useState(false)
  const [dragging, setDragging] = useState(false)
  const zone = useRef(null)
  const start = useRef(null)
  const swiped = useRef(false)
  const active = clients[current]
  const cycling = visible && !still && !inBackground && !hover && !focused && !dragging

  useEffect(() => {
    const onVisibility = () => setInBackground(document.hidden)
    onVisibility()
    document.addEventListener('visibilitychange', onVisibility)
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.15,
    })
    observer.observe(zone.current)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  useEffect(() => {
    if (!cycling) return
    const id = setTimeout(() => setCurrent((c) => wrapIndex(c + 1, count)), interval)
    return () => clearTimeout(id)
  }, [current, cycling])

  function pick(index) {
    const target = wrapIndex(index, count)
    setCurrent(target)
    if (document.activeElement?.closest('#logo-track')) {
      requestAnimationFrame(() =>
        zone.current?.querySelector('.client[data-pos="0"] button')?.focus({ preventScroll: true }),
      )
    }
  }

  function onKey(event) {
    const targets = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: count - 1 }
    if (!Object.hasOwn(targets, event.key)) return
    event.preventDefault()
    pick(targets[event.key])
  }

  function startDrag(event) {
    if (!event.isPrimary || event.button !== 0) return
    swiped.current = false
    start.current = { x: event.clientX, y: event.clientY, id: event.pointerId }
    event.target.setPointerCapture(event.pointerId)
    setDragging(true)
  }

  function endDrag(event) {
    const point = start.current
    if (!point || point.id !== event.pointerId) return
    start.current = null
    setDragging(false)
    if (event.type !== 'pointerup') return
    const x = event.clientX - point.x,
      y = event.clientY - point.y
    if (Math.abs(x) > 32 && Math.abs(x) > Math.abs(y) * 1.2) {
      swiped.current = true
      pick(current + (x < 0 ? 1 : -1))
    }
  }

  function pickFromLogo(index, event) {
    if (!swiped.current || event.detail === 0) pick(index)
  }

  return (
    <section id="clients" className="block" aria-labelledby="clients-title">
      <div className="wrap">
        <div className="clients-head rise">
          <h2 id="clients-title">
            Our <em>clients.</em>
          </h2>
        </div>
        <div
          className="brands rise"
          ref={zone}
          role="region"
          aria-roledescription="carousel"
          aria-label="Client logos"
          tabIndex={0}
          onPointerEnter={(e) => setHover(e.pointerType === 'mouse')}
          onPointerLeave={() => setHover(false)}
          onFocus={() => setFocused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false)
          }}
          onKeyDown={onKey}
        >
          <div
            id="logo-track"
            onPointerDown={startDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onLostPointerCapture={endDrag}
          >
            {clients.map(({ name }, index) => (
              <Slide
                key={name}
                index={index}
                position={slidePosition(index, current, count)}
                onPick={pickFromLogo}
              />
            ))}
          </div>
          <div className="brand-name" aria-live={cycling ? 'off' : 'polite'} aria-atomic="true">
            <h3 id="client-name" key={active.name}>
              {active.name}
            </h3>
            <span id="field" key={active.industry}>
              {active.industry}
            </span>
          </div>
          <div className="controls">
            <button
              type="button"
              className="round"
              id="previous"
              aria-label="Previous client"
              onClick={() => pick(current - 1)}
            >
              <Icon name="chevron" />
            </button>
            <div className="pips">
              {clients.map(({ name }, i) => (
                <button
                  key={name}
                  type="button"
                  aria-label={'Show ' + name}
                  aria-pressed={current === i}
                  onClick={() => pick(i)}
                />
              ))}
            </div>
            <button
              type="button"
              className="round"
              id="next"
              aria-label="Next client"
              onClick={() => pick(current + 1)}
            >
              <Icon name="chevron" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
