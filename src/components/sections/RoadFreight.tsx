import Image from 'next/image'
import Link from 'next/link'

import styles from './RoadFreight.module.css'
import { RollUp } from '@/components/ui/RollUp'

export function RoadFreight() {
  return (
    <section className={styles.section} aria-labelledby="road-freight-title">
      <div className={styles.inner}>
        <p className={styles.label}>
          <Image src="/brand/tail.png" alt="" width={24} height={24} />
          Road freight
        </p>
        <RollUp>
          <h2 id="road-freight-title" className={styles.title}>
            Every mile. <span>Every delivery.</span>
          </h2>
        </RollUp>
        <RollUp delay={100}>
          <p className={styles.description}>
            Reliable road transport that keeps your cargo moving safely and on time.
          </p>
        </RollUp>
        <RollUp delay={180}>
          <div className={styles.actions}>
            <Link href="/contact" className="text-link">
              Get a quote
            </Link>
          </div>
        </RollUp>
        <div className={styles.visual}>
          <Image
            className={styles.truck}
            src="/images/road-freight-truck.png"
            alt="White semi-truck carrying an orange shipping container"
            width={2172}
            height={724}
            sizes="(min-width: 1280px) 1200px, 94vw"
          />
        </div>
      </div>
    </section>
  )
}
