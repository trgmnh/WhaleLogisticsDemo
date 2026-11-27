import Link from 'next/link'

import { PageHero } from '@/components/sections/PageHero'

export default function NotFound() {
  return (
    <PageHero
      eyebrow="Not found"
      title="Page not found."
      lede="The page you’re looking for has moved or doesn’t exist."
    >
      <Link className="btn btn--primary btn--lg" href="/">
        Back to the home page
      </Link>
    </PageHero>
  )
}
