import { certification } from '../data/portfolioData'
import { Section } from './Section'

export function Certifications() {
  return (
    <Section
      id="certifications"
      index="05"
      title="Certifications"
      subtitle="Structured technical training and foundational software development coursework."
    >
      <article className="relative overflow-hidden rounded-2xl border border-stone-200/90 bg-white p-6 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-[0_10px_24px_-12px_rgba(24,24,27,0.12)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8">
        <div
          className="absolute inset-y-0 left-0 w-1 bg-[#8B2635]"
          aria-hidden="true"
        />

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="inline-flex w-fit items-center rounded-md bg-[#F5E9EB] px-2.5 py-1 font-mono text-[11px] font-medium tracking-wider text-[#8B2635] uppercase">
            {certification.label}
          </span>
          <span className="font-mono text-xs tracking-wide text-stone-500">
            {certification.period}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-semibold tracking-tight text-zinc-900">
          {certification.title}
        </h3>

        <p className="mt-1.5 text-sm font-medium text-[#8B2635]">
          {certification.issuer}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
          {certification.summary}
        </p>
      </article>
    </Section>
  )
}
