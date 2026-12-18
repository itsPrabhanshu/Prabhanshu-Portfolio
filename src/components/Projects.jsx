import { projects } from '../data/portfolioData'
import { useReveal } from '../hooks/useReveal'
import { Section } from './Section'

function ProjectCard({ project, index }) {
  const [revealRef, isVisible] = useReveal(0.1)

  return (
    <div
      ref={revealRef}
      style={{ transitionDelay: `${index * 70}ms` }}
      className={`flex transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-stone-300/90 hover:shadow-[0_14px_30px_-14px_rgba(24,24,27,0.13)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
        <div className="aspect-video w-full overflow-hidden border-b border-stone-200/80 bg-[#F4F2EC]">
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-semibold tracking-tight text-zinc-900">
                {project.title}
              </h3>
              <span className="shrink-0 font-mono text-xs text-stone-400 transition-colors duration-350 group-hover:text-[#8B2635]">
                {project.id}
              </span>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              {project.description}
            </p>

            <ul className="mt-4 space-y-1.5">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-xs leading-relaxed text-stone-600 sm:text-[13px]"
                >
                  <span
                    className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#8B2635]/70"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 flex flex-wrap gap-2 border-t border-stone-100 pt-4">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-[#F5E9EB] px-2.5 py-1 font-mono text-xs font-medium text-[#8B2635]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </article>
    </div>
  )
}

export function Projects() {
  return (
    <Section
      id="projects"
      index="03"
      title="Selected Projects"
      subtitle="Database-backed management systems built with .NET, C#, and relational databases."
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </Section>
  )
}
