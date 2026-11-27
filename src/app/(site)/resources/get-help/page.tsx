import type { Metadata } from 'next'
import Link from 'next/link'

import { PageHero } from '@/components/sections/PageHero'
import { QuickAnswers } from '@/components/sections/QuickAnswers'
import { SmartLink } from '@/components/ui/SmartLink'
import { resourcePages } from '@/content/resources'
import { company } from '@/content/site'

export const metadata: Metadata = {
  title: resourcePages.help.label,
  description: resourcePages.help.description,
}

export default function HelpPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title={resourcePages.help.label}
        lede="Use the customer portal to follow a shipment, or talk to our team about booking, customs clearance or delivery."
      >
        <div className="resource-actions">
          <SmartLink
            className="btn btn--primary"
            link={{ label: 'Track a shipment', href: company.portalUrl, external: true }}
          />
          <Link className="btn btn--ghost-light" href="/contact">
            Contact our team
          </Link>
        </div>
      </PageHero>
      <section className="section section--grey resource-content" aria-label="Freight questions">
        <div className="container">
          <QuickAnswers />
        </div>
      </section>
    </>
  )
}
