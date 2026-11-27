/*
 * GROQ queries used by src/lib/cms.ts. Each one returns the same shape the pages
 * already use (see src/content/site.ts), so the pages don't change when Sanity
 * is connected.
 */

const serviceFields = `
  "slug": slug.current,
  title,
  summary,
  people,
  platform,
  "image": image.asset->url,
  "imageAlt": coalesce(image.alt, title)
`

const postFields = `
  "slug": slug.current,
  title,
  excerpt,
  category,
  publishedAt,
  "image": image.asset->url,
  "imageAlt": coalesce(image.alt, title)
`

export const servicesQuery = `*[_type == "service"] | order(order asc, title asc) { ${serviceFields} }`

export const serviceBySlugQuery = `*[_type == "service" && slug.current == $slug][0] { ${serviceFields} }`

export const postsQuery = `*[_type == "post"] | order(publishedAt desc) { ${postFields} }`

export const postBySlugQuery = `*[_type == "post" && slug.current == $slug][0] { ${postFields}, body }`

export const pageBySlugQuery = `*[_type == "page" && slug.current == $slug][0] {
  "slug": slug.current,
  title,
  heading,
  intro
}`

export const homeHeroQuery = `*[_type == "homeHero"][0] {
  eyebrow,
  headline,
  highlight,
  subtext,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  "image": image.asset->url,
  "imageAlt": image.alt,
  "features": features[] { icon, title, subtitle }
}`
