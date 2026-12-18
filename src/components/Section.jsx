import { useReveal } from '../hooks/useReveal'

export function Section({ id, index, title, subtitle, children }) {
  const [ref, isVisible] = useReveal()

  return (
    <section
      id={id}
      ref={ref}
      className={`scroll-mt-20 border-t border-stone-200/90 py-18 sm:py-24 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <span className="font-mono text-xs tracking-widest text-[#8B2635] uppercase">
                {index}
              </span>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
                {title}
              </h2>
              {subtitle && (
                <p className="mt-3 text-sm leading-relaxed text-stone-600">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-8">{children}</div>
        </div>
      </div>
    </section>
  )
}
