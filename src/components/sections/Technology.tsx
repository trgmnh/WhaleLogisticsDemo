import Image from 'next/image'
import Link from 'next/link'
import { ShippingGlobe } from '@/components/globe/ShippingGlobe'
import { Label } from '@/components/ui/Label'
import { RollUp } from '@/components/ui/RollUp'
import { getTechnology } from '@/lib/cms'
import styles from './Technology.module.css'

export async function Technology() {
  const content = await getTechnology()
  const descriptionParts = content.description.split(
    /(shipment visibility|intelligent automation|ERP integration)/gi,
  )

  return (
    <section className={styles.section} aria-labelledby="tech-title">
      <div className={'container ' + styles.layout}>
        <ShippingGlobe />
        <div className={styles.copy}>
          <Label>{content.label}</Label>
          <RollUp>
            <h2 id="tech-title" className="h2">
              <em>{content.highlight}</em> {content.heading}
            </h2>
          </RollUp>
          <RollUp className={styles.descriptionReveal} delay={100}>
            <p className="lede">
              {descriptionParts.map((part, index) =>
                /^(shipment visibility|intelligent automation|ERP integration)$/i.test(part) ? (
                  <span key={`${part}-${index}`} className={styles.highlight}>
                    {part}
                  </span>
                ) : (
                  part
                ),
              )}
            </p>
          </RollUp>
          <RollUp delay={180}>
            <Link className={'text-link ' + styles.cta} href="/technology">
              {content.ctaLabel}
            </Link>
          </RollUp>
          <ul className={styles.capabilities} aria-label="Technology capabilities">
            <li>
              <Image
                className={styles.capabilityIcon}
                src="/images/technology-capabilities/tracking.svg"
                alt=""
                width={64}
                height={64}
              />
              <span>Real-time tracking</span>
            </li>
            <li>
              <Image
                className={styles.capabilityIcon}
                src="/images/technology-capabilities/automation.png"
                alt=""
                width={64}
                height={64}
              />
              <span>Operational automation</span>
            </li>
            <li>
              <Image
                className={styles.capabilityIcon}
                src="/images/technology-capabilities/integration.png"
                alt=""
                width={64}
                height={64}
              />
              <span>ERP &amp; system integration</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
