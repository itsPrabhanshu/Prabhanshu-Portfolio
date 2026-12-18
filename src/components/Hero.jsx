import { profile } from '../data/portfolioData'
import { ArrowDownIcon, MailIcon } from './Icons'

export function Hero() {
  return (
    <section
      id="home"
      className="hero-base relative scroll-mt-20 overflow-hidden pt-20 pb-22 sm:pt-28 sm:pb-30"
    >
      {/* Layer 2: Soft diffused muted crimson/terracotta ambient glow behind Hero content */}
      <div
        className="pointer-events-none absolute inset-0 opacity-65 sm:opacity-100"
        aria-hidden="true"
      >
        <div className="hero-glow-primary absolute -top-10 left-[8%] h-[115%] w-[82%] sm:left-[14%] sm:w-[68%]" />
        <div className="hero-glow-secondary absolute top-4 right-[2%] h-[90%] w-[48%]" />
      </div>

      {/* Layer 3: Subtle fine-grain editorial noise overlay */}
      <div
        className="hero-grain pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 sm:px-8">
        <div className="max-w-4xl">
          <div className="space-y-2">
            <p className="text-sm font-semibold tracking-[0.14em] text-zinc-900 uppercase sm:text-base">
              {profile.heroName}
            </p>
            <p className="inline-flex items-center gap-2.5 font-mono text-xs tracking-widest text-[#8B2635] uppercase">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#8B2635]"
                aria-hidden="true"
              />
              {profile.title}
            </p>
          </div>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.12]">
            {profile.headline}
          </h1>

          <div className="mt-7 max-w-2xl space-y-4 text-base leading-relaxed text-stone-600 sm:text-lg">
            <p>{profile.introParagraph1}</p>
            <p>{profile.introParagraph2}</p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#8B2635] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#6E1D29] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B2635]"
            >
              View Projects
              <ArrowDownIcon className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-5 py-3 text-sm font-medium text-zinc-800 transition-colors hover:border-stone-400 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-800"
            >
              <MailIcon className="h-4 w-4 text-stone-600" />
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
