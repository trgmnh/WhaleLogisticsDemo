'use client'

import { NextStudio } from 'next-sanity/studio'

import config from '../../../../sanity.config'

/* Client-only wrapper, so the Studio code never runs on the server. */
export function Studio() {
  return <NextStudio config={config} />
}
