type Link = {
  type?: ('internal' | 'custom') | null
  page?: { slug: string } | number | null
  url?: string | null
}

export const linkHref = (link?: Link | null): string => {
  if (!link) return '#'
  if (link.type === 'custom') return link.url || '#'
  const page = link.page
  if (page && typeof page === 'object') return page.slug === 'home' ? '/' : `/${page.slug}`
  return '#'
}
