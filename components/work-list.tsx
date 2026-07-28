'use client'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { ChevronDownIcon } from 'lucide-react'
import { ArrowIcon } from '@/components/icons'
import { cn } from '@/lib/utils'
import { WORK_EXPERIENCE } from '@/app/data'

export function WorkList() {
  const [openId, setOpenId] = useState<string | null>(WORK_EXPERIENCE[0]?.id)

  return (
    <ol className="relative space-y-1 before:absolute before:top-3 before:bottom-3 before:left-[3px] before:w-px before:bg-gradient-to-b before:from-zinc-200 before:via-zinc-200 before:to-transparent dark:before:from-zinc-800 dark:before:via-zinc-800">
      {WORK_EXPERIENCE.map((job, index) => {
        const isOpen = openId === job.id
        const isCurrent = index === 0

        return (
          <li key={job.id} className="relative pl-6">
            <span
              className={cn(
                'absolute top-[1.15rem] left-0 h-[7px] w-[7px] rounded-full ring-4 ring-white dark:ring-zinc-950',
                isCurrent
                  ? 'bg-emerald-500'
                  : 'bg-zinc-300 dark:bg-zinc-700',
              )}
            />
            {isCurrent && (
              <span className="absolute top-[1.15rem] left-0 h-[7px] w-[7px] animate-ping rounded-full bg-emerald-500 opacity-60" />
            )}

            <div
              className={cn(
                'rounded-xl border transition-colors duration-300',
                isOpen
                  ? 'border-zinc-200 bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-900/50'
                  : 'border-transparent hover:border-zinc-200 hover:bg-zinc-50/70 dark:hover:border-zinc-800 dark:hover:bg-zinc-900/50',
              )}
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : job.id)}
                aria-expanded={isOpen}
                className="flex w-full items-start justify-between gap-4 px-3 py-3 text-left"
              >
                <div className="min-w-0">
                  <h3 className="truncate font-[450] text-zinc-900 dark:text-zinc-100">
                    {job.title}
                  </h3>
                  <p className="truncate text-sm text-zinc-500 dark:text-zinc-400">
                    {job.company}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="font-[family-name:var(--font-geist-mono)] text-xs text-zinc-500 tabular-nums dark:text-zinc-500">
                    {job.period}
                  </span>
                  <ChevronDownIcon
                    className={cn(
                      'h-4 w-4 text-zinc-400 transition-transform duration-300 dark:text-zinc-600',
                      isOpen && 'rotate-180',
                    )}
                  />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-3 px-3 pb-3">
                      <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {job.description}
                      </p>
                      <a
                        href={job.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-zinc-500 transition-colors hover:text-accent-600 dark:text-zinc-500 dark:hover:text-accent-300"
                      >
                        Visit {job.company}
                        <ArrowIcon className="h-3 w-3" />
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
