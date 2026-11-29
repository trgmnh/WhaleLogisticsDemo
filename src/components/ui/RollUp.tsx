'use client'

import { useEffect, useRef, useState } from 'react'

import styles from './RollUp.module.css'

export function RollUp({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const element = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const target = element.current
    if (!target) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches || !('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }

    setReady(true)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setVisible(true)
        observer.disconnect()
      },
      { threshold: 0, rootMargin: '0px' },
    )

    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={element} className={`${styles.reveal} ${className}`}>
      <div
        className={styles.content}
        data-ready={ready || undefined}
        data-visible={visible || undefined}
        style={{ '--roll-up-delay': `${delay}ms` } as React.CSSProperties}
      >
        {children}
      </div>
    </div>
  )
}
