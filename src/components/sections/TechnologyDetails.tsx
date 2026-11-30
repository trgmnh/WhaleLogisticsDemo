import Image from 'next/image'
import Link from 'next/link'

import { company, techTools } from '@/content/site'
import { BlockIllustration } from '@/components/ui/BlockIllustration'
import { Label } from '@/components/ui/Label'
import { WhaleMark } from '@/components/ui/WhaleMark'
import styles from './TechnologyDetails.module.css'

const moduleDetails = {
  alert: {
    image: '/images/tablet-review.webp',
    alt: 'A team reviewing information together on a tablet',
    points: [
      'Shipment visibility focused on exceptions that need attention.',
      'Earlier warnings give your account manager time to act.',
      'ASCLA 2026 finalist in Big Data, IT and BI.',
    ],
  },
  booking: {
    image: '/images/bookings-team.webp',
    alt: 'The bookings team working together',
    points: [
      'Submit orders through an upload or API.',
      'Keep supplier and product information in sync.',
      'Connect booking information with your existing systems.',
    ],
  },
  automation: {
    image: '/images/developer.webp',
    alt: 'A developer working on a laptop',
    points: [
      'Automate repetitive data entry and status updates.',
      'Streamline document handling across operations.',
      'Give our people more time to support your business.',
    ],
  },
  capacity: {
    image: '/images/cranes.webp',
    alt: 'Cranes at a container terminal',
    points: [
      'Compare scheduled capacity with what actually sailed.',
      'Follow China-to-east-coast capacity each week.',
      'Account for blank sailings when planning shipments.',
    ],
  },
}

export function TechnologyDetails() {
  return (
    <>
      <section
        className={`section section--white section--wave-top ${styles.introduction}`}
        aria-labelledby="tech-title"
      >
        <div className={`container ${styles.introCopy}`}>
          <Label>Technology</Label>
          <h2 id="tech-title" className="h2">
            <em>Technology</em> we build ourselves.
          </h2>
          <p className="lede">
            Our in-house innovation team builds the tracking, visibility and ERP integration tools
            our people use every day. For you that means fewer emails, earlier warnings about delays
            and freight data that drops straight into your own systems.
          </p>
          <div className={styles.introFoot}>
            <p className="tech__stat">
              <b>70+</b>
              <span>automations in production, built by our Innovation Team</span>
            </p>
            <div className={styles.actions}>
              <Link className="btn btn--primary" href="/#quote">
                Request a portal demo
              </Link>
              <a
                className="text-link"
                href={company.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Customer portal login
              </a>
            </div>
          </div>
        </div>
      </section>
      {techTools.map((tool, index) => {
        const details = moduleDetails[tool.icon]
        const titleId = `technology-module-${tool.icon}`
        return (
          <section
            key={tool.icon}
            className={`section ${styles.module} ${index % 2 === 1 ? styles.reverse : ''} ${index === techTools.length - 1 ? styles.dark : ''}`}
            aria-labelledby={titleId}
          >
            {index === techTools.length - 1 ? <WhaleMark /> : null}
            <div className={`container ${styles.moduleLayout}`}>
              {/* Inline position and ratio keep the fill image contained even before the CSS loads. */}
              <div
                className={styles.moduleImage}
                style={{
                  position: 'relative',
                  aspectRatio: '4 / 3',
                  overflow: 'hidden',
                  borderRadius: 'var(--radius)',
                }}
              >
                <Image
                  src={details.image}
                  alt={details.alt}
                  fill
                  sizes="(min-width: 1440px) 580px, (min-width: 800px) 44vw, 90vw"
                />
              </div>
              <div className={styles.moduleCopy}>
                <BlockIllustration name={tool.icon} />
                <h2 id={titleId} className="h2">
                  {tool.title}
                </h2>
                <p className="lede">{tool.text}</p>
                <ul className={styles.points}>
                  {details.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )
      })}
    </>
  )
}
