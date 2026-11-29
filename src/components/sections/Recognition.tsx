import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { Label } from '@/components/ui/Label'
import { CountUp } from '@/components/ui/CountUp'
import { WhaleMark } from '@/components/ui/WhaleMark'
import { companyPages } from '@/content/companyPages'
import styles from './Recognition.module.css'

const honours = [
  {
    title: 'Freight Forwarder of the Year 2025',
    by: 'DCN Australian Shipping and Maritime Industry Awards',
  },
  { title: 'Finalist, ASCLA Awards 2026', by: 'Big Data, IT and BI, for Freight by Exception' },
  {
    title: 'Gold Stevie Award 2021',
    by: 'Fastest-Growing Company of the Year, Asia, Australia and New Zealand',
  },
]

const stats = [
  { value: '48', text: 'hours, start to pitch, at Hackathon 01' },
  { value: '140', text: 'business and computing students' },
  { value: '26', text: 'teams, each with a working demo' },
]

export function Recognition({
  showWave = true,
  showMark = true,
}: {
  showWave?: boolean
  /** Dim whale watermark in the top-right corner. Off on the About page. */
  showMark?: boolean
}) {
  return (
    <section
      className={`section section--blue${showWave ? ' section--wave-top' : ''}`}
      aria-labelledby="recog-title"
    >
      {showMark ? <WhaleMark /> : null}
      <div className={`container ${styles.grid}`}>
        <div className={styles.intro}>
          <div>
            <Label>Awards and partnerships</Label>
            <h2 id="recog-title" className={styles.title}>
              Recognised for the way we <em>move freight.</em>
            </h2>
          </div>
          <div className={styles.figures}>
            <p className={styles.statsLabel}>Whale × UOW · Hackathon 01</p>
            <dl className={styles.stats}>
              {stats.map((s) => (
                <div key={s.value}>
                  <dt>
                    <CountUp value={Number(s.value)} />
                  </dt>
                  <dd>{s.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <article className={`${styles.card} ${styles.partnership}`}>
          <div className={styles.photo}>
            <Image
              src="/images/hackathon.webp"
              alt="Students working on laptops at the Whale and UOW hackathon"
              fill
              sizes="(min-width: 700px) 55vw, 90vw"
            />
          </div>
          <div className={styles.body}>
            <Image
              src="/brand/uow-white.png"
              alt="University of Wollongong"
              width={96}
              height={79}
              className={styles.partnerLogo}
            />
            <h3>Tomorrow’s freight talent, on today’s real problems.</h3>
            <p>
              Our University of Wollongong partnership puts students on live freight challenges,
              bringing fresh ideas to work for our customers.
            </p>
            <Link
              href={`${companyPages.partners.href}#university-of-wollongong`}
              className={styles.link}
            >
              Explore the partnership <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </article>
        <article className={`${styles.card} ${styles.awards}`}>
          <div className={styles.awardVisual}>
            <Image
              src="/brand/dcn-white.png"
              alt="DCN Freight Forwarder of the Year 2025"
              width={240}
              height={108}
            />
          </div>
          <div className={styles.body}>
            <h3>{honours[0].title}</h3>
            <p>{honours[0].by}</p>
            <ul className={styles.honours}>
              {honours.slice(1).map((honour) => (
                <li key={honour.title}>
                  <h4>{honour.title}</h4>
                  <p>{honour.by}</p>
                </li>
              ))}
            </ul>
            <Link href="/about" className={styles.link}>
              About Whale <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </article>
      </div>
    </section>
  )
}
