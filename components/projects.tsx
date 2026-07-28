'use client'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { AnimatedBackground } from '@/components/ui/animated-background'
import { Spotlight } from '@/components/ui/spotlight'
import { ArrowIcon } from '@/components/icons'
import { Section } from '@/components/section'
import { PROJECTS, type ProjectCategory } from '@/app/data'

const FILTERS: Array<ProjectCategory | 'All'> = [
  'All',
  'AI',
  'Open source',
  'Product',
  'Other',
]

export function ProjectFilter({
  value,
  onChange,
}: {
  value: string
  onChange: (next: string) => void
}) {
  return (
    <div className="flex flex-wrap items-center gap-0.5">
      <AnimatedBackground
        defaultValue={value}
        onValueChange={(next) => next && onChange(next)}
        className="rounded-full bg-zinc-100 dark:bg-zinc-800"
        transition={{ type: 'spring', bounce: 0, duration: 0.25 }}
        enableHover={false}
      >
        {FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            data-id={filter}
            aria-label={`Show ${filter} projects`}
            className="px-2.5 py-1 text-xs text-zinc-500 transition-colors duration-200 data-[checked=true]:text-zinc-900 dark:text-zinc-500 dark:data-[checked=true]:text-zinc-100"
          >
            {filter}
          </button>
        ))}
      </AnimatedBackground>
    </div>
  )
}

export function ProjectGrid({ filter }: { filter: string }) {
  const visible = PROJECTS.filter(
    (project) => filter === 'All' || project.category === filter,
  )

  return (
    <div className="columns-1 gap-3 sm:columns-2">
      <AnimatePresence initial={false}>
        {visible.map((project, index) => (
          <motion.a
            key={project.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{
              duration: 0.3,
              delay: Math.min(index * 0.03, 0.2),
              ease: [0.22, 1, 0.36, 1],
            }}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative mb-3 block break-inside-avoid rounded-2xl bg-zinc-200/60 p-px transition-transform duration-300 hover:-translate-y-1 dark:bg-zinc-800/60"
          >
            <Spotlight
              className="from-accent-400 via-accent-500 to-sky-400 blur-2xl"
              size={140}
            />
            <div className="relative flex h-full flex-col rounded-[15px] bg-white p-4 dark:bg-zinc-950">
              <div className="flex items-start justify-between gap-2">
                <span className="font-[family-name:var(--font-geist-mono)] text-[10px] tracking-wider text-zinc-400 uppercase dark:text-zinc-600">
                  {project.category}
                </span>
                <ArrowIcon className="h-3 w-3 text-zinc-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-500 dark:text-zinc-600" />
              </div>
              <h3 className="mt-2 font-[450] text-zinc-900 dark:text-zinc-50">
                {project.name}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {project.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] text-zinc-600 transition-colors group-hover:bg-accent-50 group-hover:text-accent-600 dark:bg-zinc-900 dark:text-zinc-400 dark:group-hover:bg-zinc-800 dark:group-hover:text-accent-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.a>
        ))}
      </AnimatePresence>
    </div>
  )
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<string>('All')

  return (
    <Section
      id="projects"
      index="02"
      title="Selected Projects"
      action={<ProjectFilter value={filter} onChange={setFilter} />}
    >
      <ProjectGrid filter={filter} />
    </Section>
  )
}
