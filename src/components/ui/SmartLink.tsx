import Link from 'next/link'

import type { NavLink } from '@/content/site'

export function SmartLink({
  link,
  className,
  children,
}: {
  link: NavLink
  className?: string
  children?: React.ReactNode
}) {
  const content = children ?? link.label
  if (link.external || /^https?:|^mailto:|^tel:/.test(link.href)) {
    return (
      <a
        href={link.href}
        className={className}
        {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    )
  }
  return (
    <Link href={link.href} className={className}>
      {content}
    </Link>
  )
}
