'use client'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { ReactNode, useEffect, useRef, useState } from 'react'

type SectionProps = {
  id: string
  index: string
  title: string
  action?: ReactNode
  children: ReactNode
}

/**
 * Scroll-revealed section with a monospace index label and a fading hairline.
 */
export function Section({ id, index, title, action, children }: SectionProps) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [forceShown, setForceShown] = useState(false)

  // A section taller than the viewport can be landed in the middle of — via a
  // #hash deep link or restored scroll — without ever crossing its edges, so
  // the observer may not fire. Reveal it if it already covers the viewport.
  useEffect(() => {
    const check = () => {
      const element = ref.current
      if (!element) return
      const rect = element.getBoundingClientRect()
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        setForceShown(true)
        window.removeEventListener('scroll', check)
      }
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [])

  const shown = inView || forceShown

  return (
    <motion.section
      ref={ref}
      id={id}
      className="scroll-mt-24"
      initial={reduced ? false : { opacity: 0, y: 24, filter: 'blur(6px)' }}
      animate={
        shown || reduced
          ? { opacity: 1, y: 0, filter: 'blur(0px)' }
          : undefined
      }
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mb-6 flex items-baseline gap-3">
        <span className="font-[family-name:var(--font-geist-mono)] text-xs text-zinc-400 tabular-nums dark:text-zinc-600">
          {index}
        </span>
        <h2 className="text-lg font-medium text-zinc-900 dark:text-zinc-100">
          {title}
        </h2>
        <span className="rule-fade h-px flex-1 text-zinc-900 dark:text-zinc-100" />
        {action}
      </div>
      {children}
    </motion.section>
  )
}
