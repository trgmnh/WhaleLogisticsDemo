import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { aboutPeople } from '@/content/site'
import { Label } from '@/components/ui/Label'
import { RollUp } from '@/components/ui/RollUp'
import { SmartLink } from '@/components/ui/SmartLink'
import { WhaleMark } from '@/components/ui/WhaleMark'

import styles from './OurPeople.module.css'

/** About page: navy team section with three photo cards and an orange careers band. */
export function OurPeople() {
  const { lede, teamLink, linkedinLink, cards, careers } = aboutPeople

  return (
    <section className={`section section--navy ${styles.section}`} aria-labelledby="people-title">
      <WhaleMark />
      <div className="container">
        <header className={styles.head}>
          <Label>Our people</Label>
          <RollUp>
            <h2 id="people-title" className={`h2 ${styles.title}`}>
              The people behind <em>your freight.</em>
            </h2>
          </RollUp>
          <p className="lede">{lede}</p>
        </header>

        <ul className={styles.grid} role="list">
          {cards.map((card) => (
            <li key={card.title}>
              <Link href={card.href} className={styles.card}>
                <span className={styles.photo}>
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(min-width: 1000px) 30vw, (min-width: 640px) 45vw, 90vw"
                  />
                </span>
                <h3>{card.title}</h3>
              </Link>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <SmartLink link={teamLink} className="btn btn--primary" />
          <SmartLink link={linkedinLink} className="btn btn--ghost-light" />
        </div>

        <aside className={styles.careers} aria-labelledby="careers-title">
          <WhaleMark placement="center-right" />
          <div>
            <h3 id="careers-title">{careers.title}</h3>
            <p>{careers.text}</p>
          </div>
          <SmartLink link={careers.link} className={`btn ${styles.careersLink}`}>
            {careers.link.label} <ArrowRight size={18} aria-hidden="true" />
          </SmartLink>
        </aside>
      </div>
    </section>
  )
}
