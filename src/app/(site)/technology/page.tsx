import type { Metadata } from 'next'

import { PageHero } from '@/components/sections/PageHero'
import { QuoteSection } from '@/components/sections/QuoteSection'
import { TechnologyDetails } from '@/components/sections/TechnologyDetails'

export const metadata: Metadata = {
  title: 'Technology',
  description:
    'Freight by Exception, the Bookings Portal and automation built by Whale’s in-house Innovation Team.',
}

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology"
        title="Built in house, for importers."
        lede="Our Innovation Team builds the tools that watch your freight and flag problems before they cost you."
      />
      <TechnologyDetails />
      <QuoteSection />
    </>
  )
}
