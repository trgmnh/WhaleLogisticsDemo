/*
 * Sanity settings, read from environment variables. Set them in .env.local.
 * Only SANITY_* secrets are server-only. The project ID and dataset are public.
 */

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? ''
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'
export const apiVersion = '2025-02-19'

/** False until a project ID is set. The site then uses the built-in content. */
export const isSanityConfigured = projectId.length > 0

/** Optional. Lets the site read unpublished (draft) content for previews. Server only. */
export const readToken = process.env.SANITY_API_READ_TOKEN
/** Shared secret for /api/draft. Server only. */
export const previewSecret = process.env.SANITY_PREVIEW_SECRET
/** Webhook secret for /api/revalidate. Server only. */
export const revalidateSecret = process.env.SANITY_REVALIDATE_SECRET
