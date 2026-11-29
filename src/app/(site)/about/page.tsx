import type { Metadata } from 'next'
import Link from 'next/link'

import { About } from '@/components/sections/About'
import { CompanyGlance } from '@/components/sections/CompanyGlance'
import { Mvv } from '@/components/sections/Mvv'
import { OurPeople } from '@/components/sections/OurPeople'
import { PageHero } from '@/components/sections/PageHero'
import { QuoteSection } from '@/components/sections/QuoteSection'
import { Recognition } from '@/components/sections/Recognition'
import { TrustStrip } from '@/components/sections/TrustStrip'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Whale Logistics is an Australian-owned freight forwarder founded in Sydney in 2015. Our mission, vision and values.',
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Company"
        title="About Whale Logistics"
        lede="An Australian-owned freight forwarder committed to moving businesses forward, reliably and sustainably."
      >
        <Link href="/team" className="btn btn--primary">
          Meet the Team
        </Link>
      </PageHero>
      <TrustStrip />
      <About />
      <Mvv />
      <CompanyGlance />
      <OurPeople />
      <Recognition showMark={false} />
      <QuoteSection />
    </>
  )
}
