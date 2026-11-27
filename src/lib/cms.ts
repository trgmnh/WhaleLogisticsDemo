import {
  defaultFooter,
  defaultHeader,
  defaultHero,
  defaultPosts,
  defaultServices,
  type HeroContent,
  type HeroFeature,
  offices as defaultOffices,
  type PostCard,
  type ServiceContent,
} from '@/content/site'
import { defaultTechnology, type TechnologyContent } from '@/content/technology'
import type { PortableTextBlock } from '@portabletext/types'
import { client } from '@/sanity/lib/client'
import {
  homeHeroQuery,
  pageBySlugQuery,
  postBySlugQuery,
  postsQuery,
  serviceBySlugQuery,
  servicesQuery,
} from '@/sanity/lib/queries'

/*
 * The only content bridge the pages call. Each function reads Sanity when it is
 * configured and falls back to the built-in copy in src/content/site.ts when
 * Sanity isn't set up, is unreachable, or has no matching document. The return
 * shapes match the built-in content, so the pages don't change.
 */

const FALLBACK_IMAGE = '/images/ship-top.webp'

async function fetchCms<T>(query: string, params: Record<string, string> = {}): Promise<T | null> {
  if (!client) return null
  try {
    return await client.fetch<T>(query, params)
  } catch (error) {
    console.error('[cms] Sanity request failed, using built-in content', error)
    return null
  }
}

type ServiceRow = Omit<ServiceContent, 'image' | 'imageAlt'> & {
  image: string | null
  imageAlt: string
}

type PostRow = Omit<PostCard, 'image' | 'imageAlt'> & {
  image: string | null
  imageAlt: string
  publishedAt: string | null
  body?: PortableTextBlock[] | null
}

function toService(row: ServiceRow): ServiceContent {
  const builtIn = defaultServices.find((s) => s.slug === row.slug)
  return {
    slug: row.slug,
    title: row.title,
    summary: row.summary ?? '',
    people: row.people ?? '',
    platform: row.platform ?? '',
    image: row.image ?? builtIn?.image ?? FALLBACK_IMAGE,
    imageAlt: row.imageAlt ?? builtIn?.imageAlt ?? row.title,
  }
}

function toPost(row: PostRow): PostCard {
  const builtIn = defaultPosts.find((p) => p.slug === row.slug)
  return {
    publishedAt: row.publishedAt ?? null,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt ?? '',
    category: row.category ?? '',
    image: row.image ?? builtIn?.image ?? FALLBACK_IMAGE,
    imageAlt: row.imageAlt ?? builtIn?.imageAlt ?? row.title,
  }
}

export async function getHeader() {
  return defaultHeader
}

export async function getTechnology(): Promise<TechnologyContent> {
  const row = await fetchCms<Partial<TechnologyContent>>(
    '*[_type == "homeTechnology"] | order(_updatedAt desc)[0] { label, highlight, heading, description, ctaLabel, trackingLabel, automationLabel, integrationLabel }',
  )
  return {
    label: row?.label ?? defaultTechnology.label,
    highlight: row?.highlight ?? defaultTechnology.highlight,
    heading: row?.heading ?? defaultTechnology.heading,
    description: row?.description ?? defaultTechnology.description,
    ctaLabel: row?.ctaLabel ?? defaultTechnology.ctaLabel,
    trackingLabel: row?.trackingLabel ?? defaultTechnology.trackingLabel,
    automationLabel: row?.automationLabel ?? defaultTechnology.automationLabel,
    integrationLabel: row?.integrationLabel ?? defaultTechnology.integrationLabel,
  }
}

export async function getFooter() {
  return { ...defaultFooter, offices: defaultOffices }
}

export async function getServices(): Promise<ServiceContent[]> {
  const rows = await fetchCms<ServiceRow[]>(servicesQuery)
  return rows?.length ? rows.map(toService) : defaultServices
}

export async function getServiceBySlug(slug: string): Promise<ServiceContent | null> {
  const row = await fetchCms<ServiceRow | null>(serviceBySlugQuery, { slug })
  if (row) return toService(row)
  return defaultServices.find((s) => s.slug === slug) ?? null
}

export async function getAllPosts(): Promise<PostCard[]> {
  const rows = await fetchCms<PostRow[]>(postsQuery)
  return rows?.length ? rows.map(toPost) : defaultPosts
}

export async function getLatestPosts(limit = 3): Promise<PostCard[]> {
  return (await getAllPosts()).slice(0, limit)
}

export type PostDetail = PostCard & { publishedAt: string | null; body: PortableTextBlock[] | null }

export async function getPostBySlug(slug: string): Promise<PostDetail | null> {
  const row = await fetchCms<PostRow | null>(postBySlugQuery, { slug })
  if (row) {
    return { ...toPost(row), publishedAt: row.publishedAt ?? null, body: row.body ?? null }
  }
  const post = defaultPosts.find((p) => p.slug === slug)
  return post ? { ...post, publishedAt: null, body: null } : null
}

export type PageContent = {
  slug: string
  title: string
  heading: string | null
  intro: string | null
}

/** Returns a Sanity page document, or null so the page can use its built-in copy. */
export async function getPageBySlug(slug: string): Promise<PageContent | null> {
  return fetchCms<PageContent | null>(pageBySlugQuery, { slug })
}

type HeroRow = {
  eyebrow?: string | null
  headline?: string | null
  highlight?: string | null
  subtext?: string | null
  primaryLabel?: string | null
  primaryHref?: string | null
  secondaryLabel?: string | null
  secondaryHref?: string | null
  image?: string | null
  imageAlt?: string | null
  features?: { icon?: string | null; title?: string | null; subtitle?: string | null }[] | null
}

const featureIconNames: HeroFeature['icon'][] = ['sea', 'air', 'road', 'warehouse']

/** Homepage hero. Sanity values win field by field, and the built-in copy fills any gaps. */
export async function getHomeHero(): Promise<HeroContent> {
  const row = await fetchCms<HeroRow | null>(homeHeroQuery)
  if (!row) return defaultHero

  const features: HeroFeature[] = (row.features ?? [])
    .filter((f) => f.title)
    .map((f) => ({
      icon: featureIconNames.includes(f.icon as HeroFeature['icon'])
        ? (f.icon as HeroFeature['icon'])
        : 'sea',
      title: f.title ?? '',
      subtitle: f.subtitle ?? '',
    }))

  return {
    eyebrow: row.eyebrow ?? defaultHero.eyebrow,
    headline: row.headline ?? defaultHero.headline,
    highlight: row.highlight ?? defaultHero.highlight,
    subtext: row.subtext ?? defaultHero.subtext,
    primary: {
      label: row.primaryLabel ?? defaultHero.primary.label,
      href: row.primaryHref ?? defaultHero.primary.href,
    },
    secondary: {
      label: row.secondaryLabel ?? defaultHero.secondary.label,
      href: row.secondaryHref ?? defaultHero.secondary.href,
    },
    image: {
      src: row.image ?? defaultHero.image.src,
      alt: row.imageAlt ?? defaultHero.image.alt,
    },
    features: features.length ? features : defaultHero.features,
  }
}
