import { useLayoutEffect, useState } from 'react'

const clamp = (value, min, max) => Math.min(max, Math.max(value, min))

export function useMotion() {
  const [preference, setPreference] = useState(false)
  const [manual, setManual] = useState(null)
  const still = manual ?? preference

  useLayoutEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    setPreference(media.matches)

    const change = (e) => {
      setPreference(e.matches)
      setManual(null)
    }

    media.addEventListener('change', change)

    return () => media.removeEventListener('change', change)
  }, [])

  useLayoutEffect(() => {
    const root = document.documentElement

    root.classList.toggle('manual', manual !== null)
    root.classList.toggle('still', still)

    return () => root.classList.remove('manual', 'still')
  }, [still, manual])

  return {
    still,
    toggle: () => setManual(!still),
  }
}

// Continuous effects only touch CSS variables on the three illustrations.
export function useIllustrations(main, still) {
  useLayoutEffect(() => {
    const page = main.current

    if (still || !page.querySelector('.poster')) return

    const poster = page.querySelector('.poster')
    const hero = page.querySelector('#home')
    const city = page.querySelector('.city-art')
    const pc = page.querySelector('.computer-art')

    const mobile = matchMedia('(max-width:760px)')
    const fine = matchMedia('(hover:hover) and (pointer:fine)')

    let frame = 0,
      mx = 0,
      my = 0,
      goalX = 0,
      goalY = 0

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    function update() {
      frame = 0

      const y = Math.max(window.scrollY, 0),
        height = window.innerHeight

      const heroVisible = hero.getBoundingClientRect().bottom > 0

      const a = city.getBoundingClientRect(),
        b = pc.getBoundingClientRect()

      if (heroVisible) {
        mx += (goalX - mx) * 0.105
        my += (goalY - my) * 0.105

        poster.style.setProperty('--mx', mx.toFixed(2) + 'px')
        poster.style.setProperty('--my', my.toFixed(2) + 'px')

        poster.style.setProperty(
          '--drift',
          clamp(y * (mobile.matches ? 0.04 : 0.095), 0, 78) + 'px',
        )

        poster.style.setProperty(
          '--turn',
          mx * 0.155 + Math.min(y * 0.004, 3) + 'deg',
        )

        poster.style.setProperty(
          '--arc',
          Math.min(y * 0.028, 12) + my * 0.52 + 'deg',
        )

        if (Math.abs(goalX - mx) + Math.abs(goalY - my) > 0.06) {
          schedule()
        }
      }

      if (a.top < height && a.bottom > 0)
        city.style.setProperty(
          '--travel',
          clamp(
            (height * 0.5 - a.top - a.height * 0.5) * 0.073,
            -38,
            36,
          ) + 'px',
        )

      if (b.top < height && b.bottom > 0)
        pc.style.setProperty(
          '--computer-y',
          clamp(
            (height * 0.5 - b.top - b.height * 0.5) * 0.055,
            -21,
            22,
          ) + 'px',
        )
    }

    function move(event) {
      if (!fine.matches || event.pointerType === 'touch') return

      goalX = (event.clientX / innerWidth - 0.5) * 16
      goalY = (event.clientY / innerHeight - 0.5) * 12

      schedule()
    }

    function reset() {
      goalX = goalY = 0
      schedule()
    }

    hero.addEventListener('pointermove', move, {
      passive: true,
    })

    hero.addEventListener('pointerleave', reset)

    window.addEventListener('scroll', schedule, {
      passive: true,
    })

    window.addEventListener('resize', schedule)

    const resize = new ResizeObserver(schedule)

    resize.observe(page)

    update()

    return () => {
      resize.disconnect()

      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)

      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', reset)

      cancelAnimationFrame(frame)

      city.style.removeProperty('--travel')
      pc.style.removeProperty('--computer-y')

      for (const prop of [
        '--mx',
        '--my',
        '--drift',
        '--turn',
        '--arc',
      ])
        poster.style.removeProperty(prop)
    }
  }, [main, still])

  useLayoutEffect(() => {
    if (still || !('IntersectionObserver' in window)) return

    const page = main.current

    const targets = [...page.querySelectorAll('.rise')]

    const reveal = (el) => {
      el.classList.remove('waiting')
      observer.unobserve(el)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) reveal(target)
        })
      },
      {
        rootMargin: '0px 0px 3% 0px',
      },
    )

    const focused = (e) => {
      const container = e.target.closest('.rise')

      if (container) reveal(container)
    }

    for (const el of targets) {
      if (el.getBoundingClientRect().top >= innerHeight) {
        el.classList.add('waiting')
        observer.observe(el)
      }
    }

    page.addEventListener('focusin', focused)

    return () => {
      observer.disconnect()

      page.removeEventListener('focusin', focused)

      targets.forEach((el) => el.classList.remove('waiting'))
    }
  }, [main, still])
}