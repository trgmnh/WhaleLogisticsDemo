'use client'

import { useEffect, useState } from 'react'

import styles from './Hero.module.css'

const otherSlides = [
  {
    headline: 'Global freight,',
    highlight: 'made simple.',
    subtext:
      'Move cargo by sea, air or road with a team that handles the details from booking to delivery.',
  },
  {
    headline: 'Know where your',
    highlight: 'cargo stands.',
    subtext: 'Track shipment milestones and get early alerts when your plans need to change.',
  },
  {
    headline: 'Clear customs',
    highlight: 'with confidence.',
    subtext:
      'Our in-house brokers handle Australian customs and biosecurity so your cargo can keep moving.',
  },
]

export function HeroCarousel({
  headline,
  highlight,
  subtext,
}: {
  headline: string
  highlight: string
  subtext: string
}) {
  const slides = [{ headline, highlight, subtext }, ...otherSlides]
  const slideCount = slides.length
  const [active, setActive] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(true)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotion = () => setReducedMotion(motion.matches)
    syncMotion()
    motion.addEventListener('change', syncMotion)
    return () => motion.removeEventListener('change', syncMotion)
  }, [])

  useEffect(() => {
    if (reducedMotion) return
    const timeout = window.setTimeout(() => setActive((index) => (index + 1) % slideCount), 7000)
    return () => window.clearTimeout(timeout)
  }, [active, reducedMotion, slideCount])

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Whale Logistics highlights">
      <div className={styles.slides} aria-live={reducedMotion ? 'polite' : 'off'}>
        {slides.map((slide, index) => {
          const visible = index === active
          const Heading = visible ? 'h1' : 'h2'
          return (
            <div
              key={slide.headline}
              className={styles.slide}
              data-active={visible}
              aria-hidden={!visible}
            >
              <Heading className={styles.headline}>
                {slide.headline} <em>{slide.highlight}</em>
              </Heading>
              <p className={styles.description}>{slide.subtext}</p>
            </div>
          )
        })}
      </div>
      <div className={styles.controls} role="group" aria-label="Slide controls">
        {slides.map((slide, index) => (
          <button
            key={slide.headline}
            type="button"
            className={styles.indicator}
            aria-label={`Show slide ${index + 1}: ${slide.headline} ${slide.highlight}`}
            aria-current={index === active ? 'true' : undefined}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </div>
  )
}
