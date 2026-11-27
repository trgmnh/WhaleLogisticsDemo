import type { Metadata } from 'next'

import { PageHero } from '@/components/sections/PageHero'
import { QuoteSection } from '@/components/sections/QuoteSection'
import { Services } from '@/components/sections/Services'
import { getServices } from '@/lib/cms'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Sea and air freight, customs and biosecurity, rail, road and delivery, and exports with cargo insurance.',
}

export default async function ServicesPage() {
  const services = await getServices()
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Freight, customs and transport, end to end."
        lede="Every service has a named team behind it and technology watching over it, so you always know who to call."
      />
      <Services services={services} />
      <QuoteSection />
    </>
  )
}
