import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

type DirectoryPage = { label: string; href: string; description: string }

export function PageDirectory({ label, pages }: { label: string; pages: DirectoryPage[] }) {
  return (
    <nav className="container page-directory" aria-label={label}>
      <ul>
        {pages.map((page) => (
          <li key={page.href}>
            <Link href={page.href} className="page-directory__link">
              <h2>
                {page.label} <ArrowRight size={20} aria-hidden="true" />
              </h2>
              <p>{page.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
