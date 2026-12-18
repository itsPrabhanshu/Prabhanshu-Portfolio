import { aboutParagraphs, aboutPillars } from '../data/portfolioData'
import { Section } from './Section'

export function About() {
  return (
    <Section
      id="about"
      index="01"
      title="About"
      subtitle="Combining structured development fundamentals with hands-on web management and creative visual work."
    >
      <div className="space-y-5 text-base leading-relaxed text-stone-700 sm:text-[17px]">
        {aboutParagraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {aboutPillars.map((pillar) => (
          <article
            key={pillar.label}
            className="about-card relative overflow-hidden rounded-xl border border-stone-300/75 bg-[#F0EDE6] p-5"
          >
            <div
              className="about-card-fill pointer-events-none absolute inset-0"
              style={{ backgroundColor: pillar.hoverFill }}
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div
                className="mb-3 h-0.5 w-6 rounded-full bg-[#8B2635]/80"
                aria-hidden="true"
              />
              <h3 className="text-sm font-semibold text-zinc-900">
                {pillar.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-700">
                {pillar.detail}
              </p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
