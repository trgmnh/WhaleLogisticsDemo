import Image from 'next/image'
import type { HeroContent } from '@/content/site'
import { HeroCarousel } from './HeroCarousel'
import { HeroTracking } from './HeroTracking'
import styles from './Hero.module.css'

export function Hero({ hero }: { hero: HeroContent }) {
  return (
    <section className={styles.hero} aria-label="Whale Logistics">
      <div className={styles.scene}>
        <div className={styles.copy}>
          <HeroCarousel
            headline={hero.headline}
            highlight={hero.highlight}
            subtext={hero.subtext}
          />
          <HeroTracking />
          <div className={styles.awards} aria-label="Whale Logistics and DCN awards">
            <Image
              src="/brand/logo-navy.png"
              alt="Whale Logistics"
              width={280}
              height={91}
              className={styles.awardsLogo}
            />
            <span className={styles.awardsDivider} aria-hidden="true" />
            <Image
              src="/brand/dcn-color.png"
              alt="DCN Australian Shipping and Maritime Industry Awards, Freight Forwarder of the Year 2025"
              width={198}
              height={89}
              className={styles.awardsDcn}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
