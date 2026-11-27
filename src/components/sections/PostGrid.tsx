import Image from 'next/image'
import Link from 'next/link'

import type { PostCard } from '@/content/site'

export function PostGrid({ posts }: { posts: PostCard[] }) {
  return (
    <div className="posts">
      {posts.map((p) => (
        <article key={p.slug} className="post-card">
          <div className="post-card__img">
            <Image src={p.image} alt={p.imageAlt} fill sizes="(min-width: 1024px) 30vw, 90vw" />
            <span className="post-card__cat">{p.category}</span>
          </div>
          <h3>
            <Link href={`/resources/blog/${p.slug}`}>{p.title}</Link>
          </h3>
          <p>{p.excerpt}</p>
        </article>
      ))}
    </div>
  )
}
