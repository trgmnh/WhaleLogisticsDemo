import { aboutGlance } from '@/content/site'
import { Label } from '@/components/ui/Label'
import { RollUp } from '@/components/ui/RollUp'

import styles from './CompanyGlance.module.css'

/** About page: short company intro beside a ruled table of key facts. */
export function CompanyGlance() {
  const { intro, facts } = aboutGlance

  return (
    <section className={`section section--white ${styles.section}`} aria-labelledby="glance-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <Label>Company</Label>
          <RollUp>
            <h2 id="glance-title" className="h2">
              Whale at a <em>glance</em>
            </h2>
          </RollUp>
          <p className={`lede ${styles.intro}`}>{intro}</p>
        </div>

        <dl className={styles.facts}>
          {facts.map((fact) => (
            <div key={fact.label} className={styles.fact}>
              <dt>{fact.label}</dt>
              <dd>{fact.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
