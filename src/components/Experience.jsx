import { experiences } from '../data/portfolioData'
import { Section } from './Section'

export function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      title="Experience"
      subtitle="Freelance roles spanning WordPress e-commerce operations and creative post-production."
    >
      <div className="divide-y divide-stone-200/90 rounded-2xl border border-stone-200/90 bg-white">
        {experiences.map((item) => (
          <article key={item.role} className="p-6 sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <h3 className="text-lg font-semibold text-zinc-900">
                  {item.role}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-[#8B2635]">
                  {item.type}
                </p>
              </div>
              <span className="font-mono text-xs tracking-wide text-stone-500">
                {item.period}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-stone-600 sm:text-base">
              {item.summary}
            </p>

            <ul className="mt-4 space-y-2">
              {item.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-stone-700"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B2635]/70"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}
