import Image from 'next/image'

import styles from './Mvv.module.css'
import { ExcellenceIcon, InnovationIcon, IntegrityIcon, TeamworkIcon } from './ValueIcons'

type Value = { name: string; text: string; Icon: () => React.ReactElement }

const values: Value[] = [
  { name: 'Integrity', text: 'Honest advice and clear pricing, every time.', Icon: IntegrityIcon },
  { name: 'Teamwork', text: 'One crew working with you from quote to delivery.', Icon: TeamworkIcon },
  { name: 'Innovation', text: 'Technology that saves you time and paperwork.', Icon: InnovationIcon },
  { name: 'Excellence', text: 'High standards on every single booking.', Icon: ExcellenceIcon },
]

/** Full-width Mission / Vision / Values band: photo banner on top, values strip below. */
export function Mvv() {
  return (
    <section className={styles.section} aria-labelledby="mvv-title">
      <div className={styles.banner}>
        <Image
          className={styles.bg}
          src="/images/mvv-containers.webp"
          alt=""
          fill
          sizes="100vw"
        />
        <div className={`container ${styles.inner}`}>
          <p className={styles.eyebrow}>Mission · Vision · Values</p>
          <h2 id="mvv-title" className={styles.title}>
            Moving freight with purpose.
          </h2>
          <div className={styles.mv}>
            <article>
              <h3 className={styles.mvHeading}>
                <span>Our</span> Mission
              </h3>
              <p>
                To make freight forwarding <strong>simple, transparent</strong> and a valuable part
                of our clients’ business.
              </p>
            </article>
            <article>
              <h3 className={styles.mvHeading}>
                <span>Our</span> Vision
              </h3>
              <p>
                To be the <strong>most respected</strong> freight forwarder in the region. Not the
                biggest, the best for our clients.
              </p>
            </article>
          </div>
        </div>
      </div>

      <div className={styles.values}>
        <h3 className={styles.valuesLead}>
          <span>Our</span> Values
        </h3>
        <ul className={styles.valuesList}>
          {values.map((v, i) => (
            <li key={v.name} className={styles.value}>
              <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
              <span className={styles.icon}>
                <v.Icon />
              </span>
              <strong>{v.name}</strong>
              <p>{v.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
