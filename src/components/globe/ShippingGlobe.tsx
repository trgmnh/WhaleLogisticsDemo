'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import styles from './ShippingGlobe.module.css'

const GlobeScene = dynamic(() => import('./GlobeScene'), { ssr: false })

export function ShippingGlobe() {
  const host = useRef<HTMLDivElement>(null)
  const [load, setLoad] = useState(false)
  useEffect(() => {
    if (!host.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: '150px' },
    )
    observer.observe(host.current)
    return () => observer.disconnect()
  }, [])

  return (
    <figure className={styles.figure}>
      <div className={styles.globe} ref={host} data-entered={load}>
        <Image
          className={styles.fallback}
          src="/images/technology-globe.svg"
          alt="Globe illustrating international shipping connections"
          fill
          sizes="(max-width: 700px) 90vw, 600px"
        />
        {load && <GlobeScene />}
      </div>
    </figure>
  )
}
