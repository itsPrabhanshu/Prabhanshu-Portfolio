import { skillGroups } from '../data/portfolioData'
import { Section } from './Section'

export function Skills() {
  return (
    <Section
      id="skills"
      index="04"
      title="Technical Skills"
      subtitle="Core languages, web technologies, frameworks, databases, and computer science fundamentals."
    >
      <div className="divide-y divide-stone-200/90 rounded-2xl border border-stone-200/90 bg-white">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-7 sm:py-5"
          >
            <h3 className="w-36 shrink-0 text-sm font-semibold text-zinc-900">
              {group.category}
            </h3>

            <div className="flex flex-1 flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-stone-200 bg-[#FAFAF8] px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-[#8B2635]/40 hover:text-zinc-900 sm:text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
