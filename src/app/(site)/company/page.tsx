import type { Metadata } from 'next'

import { PageDirectory } from '@/components/layout/PageDirectory'
import { PageHero } from '@/components/sections/PageHero'
import { companyPages } from '@/content/companyPages'

const intro =
  'Get to know Whale Logistics, meet our team and partners, and explore careers with us.'

export const metadata: Metadata = {
  title: 'Company',
  description: intro,
}

export default function CompanyPage() {
  return (
    <>
      <PageHero eyebrow="Whale Logistics" title="Company" lede={intro} />
      <PageDirectory label="Explore Whale Logistics" pages={Object.values(companyPages)} />
    </>
  )
}
