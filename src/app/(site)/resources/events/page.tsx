import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { Label } from '@/components/ui/Label'
import { WhaleMark } from '@/components/ui/WhaleMark'
import { resourcePages } from '@/content/resources'
import styles from './events.module.css'

export const metadata: Metadata = {
  title: resourcePages.events.label,
  description: resourcePages.events.description,
}

const results = [
  { value: '48', label: 'hours, start to pitch, at Hackathon 01' },
  { value: '140', label: 'business and computing students' },
  { value: '26', label: 'teams, each with a working demo' },
  { value: '8', label: 'postgraduate capstones presented to Whale' },
]

const pathways = [
  {
    label: 'Hackathon',
    title: '48 hours on one real freight problem',
    text: 'Hackathon 01 asked teams to help importers see detention and demurrage risk before a container reaches the wharf. The winning team’s project moved into our Innovation Lab.',
  },
  {
    label: 'Innovation Lab',
    title: 'Bring us a real problem',
    text: 'A Whale customer can put a problem on the table. A Whale-led student team works on it with our Innovation Team, with IP agreements and NDAs in place from day one.',
  },
  {
    label: 'Capstones and internships',
    title: 'A pathway into freight',
    text: 'Master of Business and Computing capstones, the 20-Day Internship Program and Innovation Lab internships bring new skills into Whale every year.',
  },
]

export default function EventsPage() {
  return (
    <div className={styles.page}>
      <WhaleMark className={styles.mark} />
      <section className={styles.story} aria-labelledby="hackathon-title">
        <div className="container">
          <Label>Whale × UOW · Hackathon 01</Label>
          <header className={styles.heading}>
            <h1 id="hackathon-title">
              Tomorrow’s freight talent, on today’s <em>real problems.</em>
            </h1>
            <p>
              Our partnership with UOW’s School of Computing and Information Technology and School
              of Business puts students on live freight problems, and puts their best ideas to work
              for our customers. It was one of the reasons Whale was named Freight Forwarder of the
              Year 2025.
            </p>
          </header>

          <div className={styles.eventPhoto}>
            <Image
              src="/images/hackathon.webp"
              alt="Students collaborating on laptops at the Whale and UOW hackathon"
              fill
              preload
              sizes="(min-width: 1440px) 1280px, 94vw"
            />
          </div>
          <dl className={styles.results} aria-label="Hackathon results">
            {results.map((result) => (
              <div key={result.value}>
                <dt>{result.value}</dt>
                <dd>{result.label}</dd>
              </div>
            ))}
          </dl>

          <div className={styles.pathways}>
            {pathways.map((pathway) => (
              <article key={pathway.label}>
                <p className={styles.eyebrow}>{pathway.label}</p>
                <h2>{pathway.title}</h2>
                <p>{pathway.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.winner} aria-labelledby="berth-watch-title">
        <div className={`container ${styles.winnerLayout}`}>
          <div className={styles.winnerPhoto}>
            <Image
              src="/images/presenter.webp"
              alt="A presenter speaking into a microphone at an event"
              fill
              sizes="(min-width: 1440px) 580px, (min-width: 800px) 42vw, 94vw"
            />
          </div>
          <div className={styles.winnerCopy}>
            <Label>Winner, Hackathon 01</Label>
            <h2 id="berth-watch-title">Berth Watch</h2>
            <p>
              A risk model that reads vessel schedules, terminal congestion and historical clearance
              times to flag containers likely to incur detention charges, days before discharge.
              Built in 48 hours and tested on anonymised Whale shipments.
            </p>
            <dl className={styles.winnerResults} aria-label="Berth Watch testing results">
              <div>
                <dt>9 days</dt>
                <dd>earlier warning on at-risk containers</dd>
              </div>
              <div>
                <dt>81%</dt>
                <dd>of at-risk shipments flagged in testing</dd>
              </div>
            </dl>
            <div className={styles.contact}>
              <h3>Have a problem our students could solve?</h3>
              <Link href="/contact" className="text-link">
                Talk to the Innovation Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
