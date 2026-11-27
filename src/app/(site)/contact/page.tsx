import type { Metadata } from 'next'

import { BlockIllustration } from '@/components/ui/BlockIllustration'
import { Label } from '@/components/ui/Label'
import { company } from '@/content/site'
import { PageHero } from '@/components/sections/PageHero'
import { QuoteSection } from '@/components/sections/QuoteSection'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Request a freight quote, or call our Sydney or Melbourne office.',
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact and quotes"
        title="Talk to a specialist."
        lede="Sydney head office in Caringbah and our Melbourne office in Essendon North. Quotes reply within one business day."
      />
      <QuoteSection />
      <section className="section track-section" aria-labelledby="track-title">
        <div className="container">
          <Label>Existing customers</Label>
          <h2 id="track-title" className="h2">
            <em>Track</em> and document.
          </h2>
          <div className="track-band">
            <div className="track-card">
              <BlockIllustration name="tracking" />
              <h3>Track a shipment</h3>
              <p>Follow a container, bill of lading or Whale reference in the customer portal.</p>
              <a
                className="btn btn--primary"
                href={company.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open the customer portal
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
