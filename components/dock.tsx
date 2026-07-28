'use client'
import { motion } from 'motion/react'
import { MonitorIcon, MoonIcon, SunIcon } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { NAV } from '@/app/data'

const THEMES = [
  { id: 'light', label: 'Light', icon: SunIcon },
  { id: 'dark', label: 'Dark', icon: MoonIcon },
  { id: 'system', label: 'System', icon: MonitorIcon },
]

function ThemeCycle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const current = mounted ? (theme ?? 'system') : 'system'
  const index = Math.max(
    0,
    THEMES.findIndex((option) => option.id === current),
  )
  const next = THEMES[(index + 1) % THEMES.length]
  const Icon = THEMES[index].icon

  return (
    <button
      type="button"
      onClick={() => setTheme(next.id)}
      aria-label={`Switch to ${next.label} theme`}
      title={`Theme: ${THEMES[index].label}`}
      className="inline-flex h-7 w-7 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
    >
      {mounted ? <Icon className="h-3.5 w-3.5" /> : null}
    </button>
  )
}

/**
 * Floating glass nav. Fades in past the hero and highlights whichever
 * section is currently in view.
 */
export function Dock() {
  const [active, setActive] = useState<string>('')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const ids = NAV.map((item) => item.href.slice(1))
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visibleEntries[0]) setActive(visibleEntries[0].target.id)
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.05, 0.3, 0.6] },
    )

    sections.forEach((section) => observer.observe(section))

    const onScroll = () => {
      setVisible(window.scrollY > 260)
      // Near the bottom the last section can never win on ratio alone.
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.body.scrollHeight - 120
      if (atBottom) setActive(ids[ids.length - 1])
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <motion.nav
      aria-label="Section navigation"
      initial={false}
      animate={{
        opacity: visible ? 1 : 0,
        y: visible ? 0 : 16,
        pointerEvents: visible ? 'auto' : 'none',
      }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="glass fixed bottom-5 left-1/2 z-50 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-zinc-200/80 p-1 shadow-lg shadow-zinc-900/5 sm:flex dark:border-zinc-800/80 dark:shadow-black/20"
    >
      {NAV.map((item) => {
        const id = item.href.slice(1)
        const isActive = active === id
        return (
          <a
            key={item.href}
            href={item.href}
            className={cn(
              'relative rounded-full px-3 py-1.5 text-xs transition-colors',
              isActive
                ? 'text-zinc-900 dark:text-zinc-50'
                : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50',
            )}
          >
            {isActive && (
              <motion.span
                layoutId="dock-active"
                className="absolute inset-0 rounded-full bg-zinc-100 dark:bg-zinc-800"
                transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
              />
            )}
            <span className="relative">{item.label}</span>
          </a>
        )
      })}
      <span className="mx-0.5 h-4 w-px bg-zinc-200 dark:bg-zinc-800" />
      <ThemeCycle />
    </motion.nav>
  )
}
