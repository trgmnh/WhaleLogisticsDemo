import type { Metadata } from 'next'
import React from 'react'

import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SiteIntro } from '@/components/layout/SiteIntro'
import { SmoothScroll } from '@/components/layout/SmoothScroll'

import 'lenis/dist/lenis.css'
import './styles.css'

export const metadata: Metadata = {
  title: {
    default: 'Whale Logistics | Freight forwarder and customs broker, Sydney and Melbourne',
    template: '%s | Whale Logistics',
  },
  description:
    'Australian-owned freight forwarder specialising in imports. Sea and air freight, customs clearance, transport and exports from Sydney and Melbourne.',
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteIntro />
      <SmoothScroll />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  )
}
