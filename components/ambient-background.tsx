'use client'
import { useEffect, useRef } from 'react'

/**
 * Fixed decorative layer: a soft aurora behind the hero and a glow that
 * trails the cursor. Pointer tracking is skipped on touch devices and when
 * the user prefers reduced motion.
 */
export function AmbientBackground() {
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (coarse || reduced) return

    let frame = 0
    const handleMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const glow = glowRef.current
        if (!glow) return
        glow.style.setProperty('--x', `${event.clientX}px`)
        glow.style.setProperty('--y', `${event.clientY}px`)
        glow.style.opacity = '1'
      })
    }

    window.addEventListener('pointermove', handleMove)
    return () => {
      window.removeEventListener('pointermove', handleMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -top-48 left-1/2 h-96 w-[46rem] -translate-x-1/2 rounded-full bg-[conic-gradient(from_180deg,var(--color-accent-500),var(--color-sky-400),var(--color-emerald-400),var(--color-accent-500))] opacity-[0.13] blur-3xl dark:opacity-[0.18]" />
      <div
        ref={glowRef}
        className="absolute inset-0 opacity-0 transition-opacity duration-700"
        style={{
          background:
            'radial-gradient(520px circle at var(--x, 50%) var(--y, 0px), color-mix(in oklab, var(--color-accent-500) 12%, transparent), transparent 70%)',
        }}
      />
    </div>
  )
}
