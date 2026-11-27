import type { Metadata } from 'next'
import Link from 'next/link'

import { PageHero } from '@/components/sections/PageHero'
import { SlantFrame } from '@/components/ui/SlantFrame'
import { companyPages } from '@/content/companyPages'
import { resourcePages } from '@/content/resources'

import styles from './life.module.css'

export const metadata: Metadata = {
  title: companyPages.life.label,
  description: companyPages.life.description,
}

export default function LifeAtWhalePage() {
  return (
    <>
      <PageHero
        eyebrow="Company"
        title={companyPages.life.label}
        lede="Meet the people behind the freight and see how we work together, from booking a shipment to building better tools."
      >
        <Link href={companyPages.careers.href} className="btn btn--primary">
          Explore careers
        </Link>
      </PageHero>
      <div className={`container ${styles.stories}`}>
        <section className={styles.story} aria-labelledby="whale-teams">
          <SlantFrame
            src="/images/bookings-team.webp"
            alt="Whale Logistics bookings team"
            ratio="16 / 10"
            accent="bottom-left"
            className={styles.photo}
            sizes="(min-width: 761px) 45vw, 90vw"
          />
          <h2 id="whale-teams" className="h3">
            The people behind your freight
          </h2>
          <p>
            Bookings, customs and transport teams coordinate each shipment. Our Innovation Team
            builds the tools that help them spot delays and keep customers informed.
          </p>
          <Link href={companyPages.team.href} className="text-link">
            Meet the Team
          </Link>
        </section>
        <section className={styles.story} aria-labelledby="whale-learning">
          <SlantFrame
            src="/images/hackathon.webp"
            alt="Students working on laptops at the Whale and UOW hackathon"
            ratio="16 / 10"
            accent="bottom-left"
            className={styles.photo}
            sizes="(min-width: 761px) 45vw, 90vw"
          />
          <h2 id="whale-learning" className="h3">
            Learning through real freight challenges
          </h2>
          <p>
            At our University of Wollongong hackathon, students worked in teams to build and pitch
            demos that tackled real freight problems.
          </p>
          <Link href={resourcePages.events.href} className="text-link">
            Explore events
          </Link>
        </section>
      </div>
    </>
  )
}
