import type { Metadata } from 'next'
import Link from 'next/link'

import { PageHero } from '@/components/sections/PageHero'
import { SmartLink } from '@/components/ui/SmartLink'
import { companyPages } from '@/content/companyPages'
import { company } from '@/content/site'

export const metadata: Metadata = {
  title: companyPages.careers.label,
  description: companyPages.careers.description,
}

export default function CareersPage() {
  return (
    <PageHero
      eyebrow="Company"
      title="Careers at Whale"
      lede="Meet the people who move freight, clear cargo and build the technology behind both. Follow Whale Logistics on LinkedIn for company and career updates."
    >
      <div className="resource-actions">
        <SmartLink
          className="btn btn--primary"
          link={{ label: 'Whale on LinkedIn', href: company.linkedin, external: true }}
        />
        <Link className="btn btn--ghost-light" href={companyPages.team.href}>
          Meet the team
        </Link>
      </div>
    </PageHero>
  )
}
