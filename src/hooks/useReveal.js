import { useEffect, useRef, useState } from 'react'

function shouldSkipReveal() {
  if (typeof window === 'undefined') return true
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return reducedMotion || typeof IntersectionObserver === 'undefined'
}

export function useReveal(threshold = 0.12) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(shouldSkipReveal)

  useEffect(() => {
    if (isVisible) return
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(node)
        }
      },
      { threshold },
    )

    observer.observe(node)

    return () => observer.disconnect()
  }, [isVisible, threshold])

  return [ref, isVisible]
}
