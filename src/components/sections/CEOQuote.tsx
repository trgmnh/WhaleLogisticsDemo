'use client'

import { useEffect, useRef } from 'react'

import styles from './CEOQuote.module.css'

const parts = [
  { text: 'We won’t out-spend the world’s biggest forwarders.' },
  { text: 'We’ll out-serve them.', highlight: true },
  {
    text: 'Since 2015 we have built Whale around great people and our own technology, so every importer gets the attention of a small team and the capability of a big one.',
  },
]

const words = parts.flatMap(({ text, highlight }) =>
  text.split(/\s+/).map((word) => ({ word, highlight: Boolean(highlight) })),
)

export function CEOQuote() {
  const quote = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const element = quote.current
    if (!element) return

    const wordElements = Array.from(element.querySelectorAll<HTMLElement>('[data-quote-word]'))
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const update = () => {
      if (motion.matches) {
        wordElements.forEach((word) => (word.style.opacity = '1'))
        return
      }

      const rect = element.getBoundingClientRect()
      const start = window.innerHeight * 0.78
      const end = window.innerHeight * 0.45 - rect.height
      const progress = Math.max(0, Math.min(1, (start - rect.top) / (start - end)))
      const interval = 1 / wordElements.length

      wordElements.forEach((word, index) => {
        const reveal = Math.max(0, Math.min(1, (progress - index * interval) / interval))
        word.style.opacity = String(0.14 + reveal * 0.86)
      })
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    motion.addEventListener('change', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      motion.removeEventListener('change', update)
    }
  }, [])

  return (
    <p ref={quote} className={styles.quote}>
      {words.map(({ word, highlight }, index) => (
        <span key={index} data-quote-word className={highlight ? styles.highlight : undefined}>
          {word}
          {index < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </p>
  )
}
