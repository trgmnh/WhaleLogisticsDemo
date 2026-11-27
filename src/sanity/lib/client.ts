import { createClient } from 'next-sanity'

import { apiVersion, dataset, isSanityConfigured, projectId, readToken } from '@/sanity/env'

/**
 * Sanity client. `null` until a project ID is set, so the site falls back to the
 * built-in content. Only src/lib/cms.ts should import this.
 */
export const client = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: !readToken,
      token: readToken,
      perspective: 'published',
    })
  : null
