import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/portfolioData'
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  MailIcon,
} from './Icons'
import { Section } from './Section'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setCopied(false), 2200)
    } catch {
      // Clipboard API may be unavailable in restricted contexts; mailto link remains accessible.
    }
  }

  return (
    <Section
      id="contact"
      index="06"
      title="Contact"
      subtitle="Open to discussing web development roles, freelance WordPress projects, and collaborations."
    >
      <div className="rounded-2xl border border-stone-200/90 bg-white p-6 sm:p-8">
        <p className="text-base leading-relaxed text-stone-700">
          Feel free to reach out directly by email or connect on GitHub and
          LinkedIn.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#8B2635] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#6E1D29] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B2635]"
          >
            <MailIcon className="h-4 w-4" />
            <span>{profile.email}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-stone-300 bg-[#FAFAF8] px-4 py-3 text-sm font-medium text-zinc-800 transition-colors hover:border-stone-400 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-800"
          >
            {copied ? (
              <>
                <CheckIcon className="h-4 w-4 text-[#8B2635]" />
                <span>Email copied</span>
              </>
            ) : (
              <>
                <CopyIcon className="h-4 w-4 text-stone-600" />
                <span>Copy email</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 border-t border-stone-100 pt-6 sm:grid-cols-2">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-xl border border-stone-200/90 bg-[#FAFAF8] px-5 py-4 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-stone-300 hover:bg-white hover:shadow-sm motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-stone-500">
                GitHub
              </p>
              <p className="mt-1 text-sm font-medium text-zinc-900">
                github.com/itsprabhanshu
              </p>
            </div>
            <ArrowUpRightIcon className="h-4 w-4 text-stone-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#8B2635]" />
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-xl border border-stone-200/90 bg-[#FAFAF8] px-5 py-4 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-stone-300 hover:bg-white hover:shadow-sm motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-stone-500">
                LinkedIn
              </p>
              <p className="mt-1 text-sm font-medium text-zinc-900">
                Prabhanshu Paliwal
              </p>
            </div>
            <ArrowUpRightIcon className="h-4 w-4 text-stone-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#8B2635]" />
          </a>
        </div>
      </div>
    </Section>
  )
}
