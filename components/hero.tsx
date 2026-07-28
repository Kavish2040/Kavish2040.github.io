'use client'
import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { TextEffect } from '@/components/ui/text-effect'
import { TextLoop } from '@/components/ui/text-loop'
import { Magnetic } from '@/components/ui/magnetic'
import { ArrowIcon } from '@/components/icons'
import {
  EMAIL,
  INTRO,
  LOCATION,
  NAME,
  SOCIAL_LINKS,
  STATUS,
  TAGLINES,
  TIMEZONE,
} from '@/app/data'

function LocalTime() {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        timeZone: TIMEZONE,
      }).format(new Date())

    setTime(format())
    const timer = setInterval(() => setTime(format()), 30_000)
    return () => clearInterval(timer)
  }, [])

  return (
    <span className="font-[family-name:var(--font-geist-mono)] tabular-nums">
      {time ?? '--:--'}
    </span>
  )
}

export function Hero() {
  const reduced = useReducedMotion()

  return (
    <motion.header
      initial={reduced ? false : { opacity: 0, y: 16, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <a
          href="https://www.altops.co/"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/60 py-1 pr-3 pl-2.5 text-xs text-zinc-600 backdrop-blur transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </span>
          {STATUS}
          <ArrowIcon className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
        </a>
        <p className="font-[family-name:var(--font-geist-mono)] text-xs text-zinc-500 dark:text-zinc-500">
          {LOCATION} · <LocalTime />
        </p>
      </div>

      <div>
        <TextEffect
          as="h1"
          preset="fade"
          per="char"
          className="bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-600 bg-clip-text pb-1 text-4xl leading-[1.15] font-medium tracking-tight text-transparent sm:text-5xl dark:from-white dark:via-zinc-100 dark:to-zinc-400"
        >
          {NAME}
        </TextEffect>
        <div className="mt-3 flex h-6 items-center text-zinc-600 dark:text-zinc-400">
          <TextLoop interval={3}>
            {TAGLINES.map((tagline) => (
              <span key={tagline}>{tagline}</span>
            ))}
          </TextLoop>
        </div>
      </div>

      <div className="space-y-4">
        <p className="text-lg leading-relaxed text-zinc-800 dark:text-zinc-200">
          {INTRO[0]}
        </p>
        <p className="text-zinc-600 dark:text-zinc-400">{INTRO[1]}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Magnetic springOptions={{ bounce: 0 }} intensity={0.25}>
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 text-sm text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            Get in touch
            <ArrowIcon className="h-3 w-3" />
          </a>
        </Magnetic>
        {SOCIAL_LINKS.map((link) => (
          <Magnetic key={link.label} springOptions={{ bounce: 0 }} intensity={0.25}>
            <a
              href={link.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 px-4 py-2 text-sm text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
            >
              {link.label}
              <ArrowIcon className="h-3 w-3 opacity-50" />
            </a>
          </Magnetic>
        ))}
      </div>
    </motion.header>
  )
}
