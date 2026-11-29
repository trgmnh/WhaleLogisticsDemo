import { ArrowRight, Users } from 'lucide-react'
import Link from 'next/link'

import type { ServiceContent } from '@/content/site'
import { ContainerIcon, PlaneIcon, ShieldIcon, ShipIcon, TruckIcon } from '@/components/ui/Icons'
import { Label } from '@/components/ui/Label'
import { RollUp } from '@/components/ui/RollUp'

import styles from './Services.module.css'
import { ServicesTabs } from './ServicesTabs'

const serviceIcons: Partial<Record<string, typeof ContainerIcon>> = {
  'sea-freight-imports': ShipIcon,
  'air-freight': PlaneIcon,
  'customs-and-biosecurity': ShieldIcon,
  'rail-road-and-delivery': TruckIcon,
  'exports-and-cargo-insurance': ContainerIcon,
}

export function Services({
  services,
  layout = 'tabs',
}: {
  services: ServiceContent[]
  layout?: 'tabs' | 'cards'
}) {
  const showCards = layout === 'cards'

  return (
    <section
      className={`section services ${showCards ? styles.cardSection : 'section--grey'}`}
      aria-labelledby="services-title"
    >
      <div className="container">
        <header className="section-head">
          <div>
            <Label>Services</Label>
            <RollUp>
              <h2 id="services-title" className="h2">
                What we <em>do.</em>
                <br />
                Who does it.
              </h2>
            </RollUp>
          </div>
          <RollUp delay={120}>
            <p className="lede">
              Freight forwarding, customs brokerage and transport for Australian importers and
              exporters. Every service has a named team behind it and technology watching over it,
              so you always know who to call.
            </p>
          </RollUp>
        </header>
        {showCards ? (
          <ul className={styles.grid} role="list">
            {services.map((service) => {
              const Icon = serviceIcons[service.slug] ?? ContainerIcon

              return (
                <li key={service.slug} className={styles.card}>
                  <span className={styles.icon}>
                    <Icon />
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                  <Link href={`/services/${service.slug}`} className={'text-link ' + styles.link}>
                    Read more<span className="sr-only"> about {service.title}</span>
                  </Link>
                </li>
              )
            })}
            <li className={`${styles.card} ${styles.aboutCard}`}>
              <div className={styles.aboutLabel}>
                <Users size={28} strokeWidth={1.6} aria-hidden="true" />
                <span>Our story</span>
              </div>
              <h3>The people behind your freight</h3>
              <p>
                Meet the Australian-owned team behind Whale Logistics. Discover our story, our
                values and the people who keep your cargo moving.
              </p>
              <Link href="/about" className={styles.aboutLink}>
                About Whale <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </li>
          </ul>
        ) : (
          <ServicesTabs services={services} />
        )}
      </div>
    </section>
  )
}
