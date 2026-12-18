import { useEffect, useState } from 'react'
import { navLinks, profile } from '../data/portfolioData'
import { CloseIcon, MenuIcon } from './Icons'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('')

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href.slice(1))
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          setActiveHref(`#${visible[0].target.id}`)
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35],
      },
    )

    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const handleNavClick = (href) => {
    setActiveHref(href)
    setMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAFAF8]/80 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6 sm:px-8"
      >
        <a
          href="#home"
          onClick={() => handleNavClick('')}
          className="text-sm font-semibold tracking-tight text-zinc-900 transition-colors hover:text-[#8B2635]"
        >
          {profile.name}
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => {
            const isActive = activeHref === link.href
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`text-sm transition-colors ${
                    isActive
                      ? 'font-medium text-[#8B2635]'
                      : 'text-stone-600 hover:text-zinc-900'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md p-2 text-stone-700 transition-colors hover:bg-stone-200/60 hover:text-zinc-900 md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-stone-200/80 bg-[#FAFAF8]/95 px-6 py-4 backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col gap-3">
            {navLinks.map((link) => {
              const isActive = activeHref === link.href
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className={`block py-1.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[#8B2635]'
                        : 'text-stone-700 hover:text-[#8B2635]'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </header>
  )
}
