'use client'
import { Hero } from '@/components/hero'
import { Section } from '@/components/section'
import { WorkList } from '@/components/work-list'
import { ProjectsSection } from '@/components/projects'
import { AnimatedBackground } from '@/components/ui/animated-background'
import { Magnetic } from '@/components/ui/magnetic'
import { ArrowIcon } from '@/components/icons'
import { AWARDS, EDUCATION, EMAIL, PROGRAMS, SOCIAL_LINKS } from './data'

export default function Personal() {
  return (
    <main className="space-y-24 pb-8">
      <Hero />

      <Section id="work" index="01" title="Work Experience">
        <WorkList />
      </Section>

      <ProjectsSection />

      <Section id="awards" index="03" title="Awards & Publications">
        <AnimatedBackground
          enableHover
          className="rounded-xl bg-zinc-100 dark:bg-zinc-900/70"
          transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
        >
          {AWARDS.map((award, index) => (
            <div
              key={award.uid}
              data-id={award.uid}
              className="-mx-3 block rounded-xl px-3 py-3"
            >
              <div className="flex gap-3">
                <span className="mt-0.5 font-[family-name:var(--font-geist-mono)] text-xs text-zinc-300 tabular-nums dark:text-zinc-700">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0 space-y-1">
                  {award.link ? (
                    <a
                      href={award.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 font-[450] text-zinc-900 dark:text-zinc-100"
                    >
                      {award.title}
                      <ArrowIcon className="h-3 w-3 text-zinc-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 dark:text-zinc-600" />
                    </a>
                  ) : (
                    <h3 className="font-[450] text-zinc-900 dark:text-zinc-100">
                      {award.title}
                    </h3>
                  )}
                  <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {award.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </AnimatedBackground>
      </Section>

      <Section id="community" index="04" title="Programs & Communities">
        <AnimatedBackground
          enableHover
          className="rounded-xl bg-zinc-100 dark:bg-zinc-900/70"
          transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
        >
          {PROGRAMS.map((program) => (
            <div
              key={program.uid}
              data-id={program.uid}
              className="-mx-3 block rounded-xl px-3 py-3"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-[450] text-zinc-900 dark:text-zinc-100">
                    {program.name}
                  </h3>
                  <span className="font-[family-name:var(--font-geist-mono)] text-xs text-zinc-500 dark:text-zinc-500">
                    {program.role}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {program.description}
                </p>
              </div>
            </div>
          ))}
        </AnimatedBackground>
      </Section>

      <Section id="education" index="05" title="Education">
        <ol className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[3px] before:w-px before:bg-gradient-to-b before:from-zinc-200 before:to-transparent dark:before:from-zinc-800">
          {EDUCATION.map((school) => (
            <li key={school.id} className="relative pl-6">
              <span className="absolute top-[7px] left-0 h-[7px] w-[7px] rounded-full bg-zinc-300 ring-4 ring-white dark:bg-zinc-700 dark:ring-zinc-950" />
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="font-[450] text-zinc-900 dark:text-zinc-100">
                  {school.school}
                </h3>
                <span className="font-[family-name:var(--font-geist-mono)] text-xs text-zinc-500 tabular-nums dark:text-zinc-500">
                  {school.period}
                </span>
              </div>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                {school.degree}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="contact" index="06" title="Connect">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-accent-500/25 via-sky-400/20 to-emerald-400/15 p-px">
          <div className="rounded-[15px] bg-white/90 p-6 backdrop-blur dark:bg-zinc-950/90">
            <p className="max-w-md text-zinc-600 dark:text-zinc-400">
              Always up for talking about agents, healthcare AI, or anything
              worth building.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <Magnetic springOptions={{ bounce: 0 }} intensity={0.25}>
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 text-sm text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  {EMAIL}
                  <ArrowIcon className="h-3 w-3" />
                </a>
              </Magnetic>
              {SOCIAL_LINKS.map((link) => (
                <Magnetic
                  key={link.label}
                  springOptions={{ bounce: 0 }}
                  intensity={0.25}
                >
                  <a
                    href={link.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white/70 px-4 py-2 text-sm text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-white dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:border-zinc-700"
                  >
                    {link.label}
                    <ArrowIcon className="h-3 w-3 opacity-50" />
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </main>
  )
}
