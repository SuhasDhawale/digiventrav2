'use client'

import { useEffect, useRef } from 'react'

/** Desktop-only glow cursor plus magnetic pull on elements marked with data-magnetic. */
export function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced || !ref.current) return
    const el = ref.current
    el.style.display = 'block'
    let x = 0
    let y = 0
    let cx = 0
    let cy = 0
    let raf = 0
    let started = false
    let magnet: HTMLElement | null = null

    const render = () => {
      raf = 0
      cx += (x - cx) * 0.2
      cy += (y - cy) * 0.2
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`
      if (Math.abs(x - cx) > 0.4 || Math.abs(y - cy) > 0.4) {
        raf = requestAnimationFrame(render)
      }
    }

    const onMove = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      if (!started) {
        started = true
        cx = x
        cy = y
        el.style.opacity = '1'
      }
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-magnetic]')
      if (magnet && magnet !== target) magnet.style.transform = ''
      magnet = target ?? null
      if (magnet) {
        const r = magnet.getBoundingClientRect()
        const dx = (x - (r.left + r.width / 2)) * 0.25
        const dy = (y - (r.top + r.height / 2)) * 0.35
        magnet.style.transform = `translate(${dx}px, ${dy}px)`
      }
      const interactive = (e.target as HTMLElement | null)?.closest('a, button, [role="button"]')
      el.dataset.hover = interactive ? 'true' : 'false'
      if (!raf) raf = requestAnimationFrame(render)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
      if (magnet) magnet.style.transform = ''
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden size-8 rounded-full border border-accent/70 opacity-0 transition-[width,height,background-color,opacity] duration-200 data-[hover=true]:size-14 data-[hover=true]:bg-accent/10 dark:mix-blend-screen"
    />
  )
}
