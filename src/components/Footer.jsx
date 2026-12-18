import { profile } from '../data/portfolioData'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-stone-200/90 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-6 text-sm text-stone-500 sm:flex-row sm:items-center sm:px-8">
        <p>
          © {CURRENT_YEAR} {profile.name}
        </p>

        <a
          href="#home"
          className="text-sm text-stone-600 transition-colors hover:text-[#8B2635]"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
