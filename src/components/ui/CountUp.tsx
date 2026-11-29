'use client'

import { useEffect, useRef, useState } from 'react'

export function CountUp({ value }: { value: number }) {
  const [count, setCount] = useState(value)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || !('IntersectionObserver' in window)) return

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionPreference.matches) return

    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return

        observer.disconnect()
        const duration = 1400
        let startTime: number | undefined

        const animate = (time: number) => {
          startTime ??= time
          const progress = Math.min((time - startTime) / duration, 1)
          const easedProgress = 1 - (1 - progress) ** 3
          setCount(Math.round(value * easedProgress))

          if (progress < 1) frame = window.requestAnimationFrame(animate)
        }

        setCount(0)
        frame = window.requestAnimationFrame(animate)
      },
      { threshold: 0.35 },
    )

    observer.observe(element)
    return () => {
      observer.disconnect()
      window.cancelAnimationFrame(frame)
    }
  }, [value])

  return (
    <>
      <span ref={ref} aria-hidden="true">
        {count}
      </span>
      <span className="sr-only">{value}</span>
    </>
  )
}
