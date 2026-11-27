import { ArrowRight } from 'lucide-react'
import { company } from '@/content/site'
import styles from './Hero.module.css'

export function HeroTracking() {
  return (
    <div className={styles.discovery}>
      <a id="shipment-tracking" className={styles.lookup} href={company.portalUrl}>
        <svg
          width="25"
          height="25"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m12 2 9 5v10l-9 5-9-5V7Zm-9 5 9 5 9-5M12 12v10" />
        </svg>
        <strong>Track your shipment</strong>
        <span className={styles.hint}>Sign in with your portal account</span>
        <span className={styles.go} aria-hidden="true">
          <ArrowRight size={18} />
        </span>
      </a>
    </div>
  )
}
