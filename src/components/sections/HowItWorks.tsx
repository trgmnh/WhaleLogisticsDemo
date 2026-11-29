'use client'

import { Layers, Users } from 'lucide-react'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef } from 'react'

import { Label } from '@/components/ui/Label'
import { RollUp } from '@/components/ui/RollUp'
import { WhaleMark } from '@/components/ui/WhaleMark'
import styles from './HowItWorks.module.css'

const stages = [
  {
    title: 'Quote and plan',
    photo: 'quote-meeting',
    timing: 'Day 0',
    text: 'We confirm the mode, Incoterm, timing and the duty to expect before you commit.',
    person: 'Commercial team',
    platform: 'Rate and pricing tools',
  },
  {
    title: 'Book and prepare',
    photo: 'bookings-team',
    timing: 'Day 1',
    text: 'We confirm your booking, contact your supplier and check the paperwork before cargo moves.',
    person: 'Bookings team',
    platform: 'Bookings Portal',
  },
  {
    title: 'Sail',
    photo: 'ship-sea',
    timing: 'About week 1',
    text: 'Space is secured with the carrier. If a sailing changes, you hear it from us first, with options.',
    person: 'Procurement team',
    platform: 'Capacity and sailing schedules',
  },
  {
    title: 'Track',
    photo: 'tablet-review',
    timing: 'In transit',
    text: 'Freight by Exception flags shipments that need attention. Your account manager acts on them.',
    person: 'Your key account manager',
    platform: 'Freight by Exception',
  },
  {
    title: 'Clear',
    photo: 'brokers',
    timing: 'On arrival',
    text: 'Our brokers lodge the entry, calculate duty and GST, and manage any biosecurity inspection.',
    person: 'Licensed customs brokers',
    platform: 'Document and entry management',
  },
  {
    title: 'Deliver',
    photo: 'terminal',
    timing: 'After release',
    text: 'We book the delivery slot, coordinate the empty return and send shipment updates to your system.',
    person: 'Transport coordinators',
    platform: 'Scheduled data feeds into your ERP',
  },
]

export function HowItWorks() {
  const carousel = useRef<HTMLOListElement>(null)
  const scrollArea = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const list = carousel.current
    const outer = scrollArea.current
    const inner = panel.current
    if (!list || !outer || !inner) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let travel = 0
    let stickyTop = 0

    const followPage = () => {
      if (!travel) return
      const offset = stickyTop - outer.getBoundingClientRect().top
      const target = Math.max(0, Math.min(travel, offset))
      inner.style.setProperty('--progress', String(target / travel))
      if (Math.abs(list.scrollLeft - target) > 1) list.scrollLeft = target
    }

    const followCarousel = () => {
      if (!travel) return
      const offset = stickyTop - outer.getBoundingClientRect().top
      if (offset < -1 || offset > travel + 1) return
      const delta = list.scrollLeft - offset
      if (Math.abs(delta) > 1) window.scrollBy({ top: delta, behavior: 'instant' })
    }

    const measure = () => {
      const header = document.querySelector('.site-header__bar')
      const headerHeight = header?.getBoundingClientRect().height ?? 80
      const gap = 32
      outer.style.setProperty('--nav-offset', headerHeight + 'px')
      outer.style.setProperty('--anchor-gap', gap + 'px')
      const availableHeight = window.innerHeight - headerHeight
      const panelHeight = inner.getBoundingClientRect().height
      // Center the complete group below the nav. Taller groups pin once their footer is visible.
      stickyTop =
        panelHeight <= availableHeight - gap
          ? headerHeight + (availableHeight - panelHeight) / 2
          : window.innerHeight - panelHeight - gap / 2
      travel = motion.matches ? 0 : Math.max(0, list.scrollWidth - list.clientWidth)
      outer.style.setProperty('--travel', travel + 'px')
      outer.style.setProperty('--pin-top', stickyTop + 'px')
      followPage()
    }

    measure()
    const resize = new ResizeObserver(measure)
    resize.observe(inner)
    window.addEventListener('resize', measure)
    motion.addEventListener('change', measure)
    window.addEventListener('scroll', followPage, { passive: true })
    list.addEventListener('scroll', followCarousel, { passive: true })
    return () => {
      resize.disconnect()
      window.removeEventListener('resize', measure)
      motion.removeEventListener('change', measure)
      window.removeEventListener('scroll', followPage)
      list.removeEventListener('scroll', followCarousel)
    }
  }, [])

  return (
    <section className={`${styles.section} section--wave-top`} aria-labelledby="how-title">
      <WhaleMark />
      <div className="container">
        <Label>How it works</Label>
        <div className={styles.heading}>
          <RollUp>
            <h2 className={styles.title} id="how-title">
              <span>Your cargo.</span>
              <span>
                In <em>expert hands.</em>
              </span>
            </h2>
          </RollUp>
          <RollUp delay={120}>
            <p className={styles.introduction}>
              Technology does the repetitive work and spots problems early. Our people make the
              calls, talk to you and fix things. This is how a sea freight import from China to
              Sydney works with Whale, from quote to customs clearance and delivery.
            </p>
          </RollUp>
        </div>
      </div>
      <div className={styles.scrollArea} ref={scrollArea}>
        <div className={styles.panel} ref={panel}>
          <ol
            ref={carousel}
            id="process-stages"
            className={styles.cards}
            tabIndex={0}
            aria-label="Cargo journey stages"
            data-lenis-prevent-horizontal=""
          >
            {stages.map(({ title, photo, timing, text, person, platform }, index) => (
              <li key={title}>
                <div className={styles.photo}>
                  <Image
                    src={'/images/' + photo + '.webp'}
                    alt=""
                    fill
                    sizes="(max-width: 600px) 82vw, (max-width: 960px) 42vw, (min-width: 1440px) 460px, 32vw"
                  />
                </div>
                <div className={styles.body}>
                  <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
                  <div className={styles.caption}>
                    <h3>{title}</h3>
                    <span className={styles.timing}>{timing}</span>
                  </div>
                  <p className={styles.description}>{text}</p>
                  <dl className={styles.details}>
                    <div>
                      <dt>
                        <span className={styles.detailIcon}>
                          <Users size={22} strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <span className={styles.detailLabel}>Person</span>
                      </dt>
                      <dd>{person}</dd>
                    </div>
                    <div>
                      <dt>
                        <span className={styles.detailIcon}>
                          <Layers size={22} strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <span className={styles.detailLabel}>Platform</span>
                      </dt>
                      <dd>{platform}</dd>
                    </div>
                  </dl>
                </div>
              </li>
            ))}
          </ol>
          <div className={'container ' + styles.carouselFooter}>
            <div>
              <h3>From quote to your door</h3>
              <div className={styles.progress} aria-hidden="true">
                <span />
              </div>
            </div>
            <Link className={'text-link ' + styles.quote} href="/contact">
              Get a quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
