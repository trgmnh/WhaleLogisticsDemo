import type { Metadata } from 'next'

import { PageDirectory } from '@/components/layout/PageDirectory'
import { WhaleMark } from '@/components/ui/WhaleMark'
import { resourcePages } from '@/content/resources'

export const metadata: Metadata = {
  title: 'Resources',
  description: 'Explore Whale Logistics events, freight guides and customer support.',
}

export default function ResourcesPage() {
  return (
    <>
      <section
        className="section section--navy page-hero"
        aria-labelledby="resources-title"
      >
        <div className="ribs" aria-hidden="true" />
        <WhaleMark />
        <div className="container">
          <h1 id="resources-title" className="display page-hero__title">
            Resources
          </h1>
          <p className="lede page-hero__lede">
            Catch up on freight news, explore our events or get help with your shipment.
          </p>
        </div>
      </section>
      <PageDirectory label="Explore resources" pages={Object.values(resourcePages)} />
    </>
  )
}
