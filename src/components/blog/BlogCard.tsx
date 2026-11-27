import Image from 'next/image'
import Link from 'next/link'
import type { PostCard } from '@/content/site'
import { ArticleMeta } from './ArticleMeta'
import styles from './Blog.module.css'

export function BlogCard({ post, compact = false }: { post: PostCard; compact?: boolean }) {
  return (
    <article className={`${styles.article} ${compact ? styles.compact : ''}`}>
      <Link
        className={styles.cardImage}
        href={'/resources/blog/' + post.slug}
        aria-label={post.title}
      >
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          sizes={
            compact
              ? '(min-width: 800px) 16vw, 35vw'
              : '(min-width: 1000px) 30vw, (min-width: 600px) 45vw, 90vw'
          }
        />
        <span className={styles.imageCategory}>{post.category}</span>
      </Link>
      <div className={styles.cardBody}>
        <ArticleMeta post={post} showCategory={false} />
        <h2>
          <Link href={'/resources/blog/' + post.slug}>{post.title}</Link>
        </h2>
        <p className={styles.cardExcerpt}>{post.excerpt}</p>
        {!compact && (
          <Link className={'text-link ' + styles.cardCta} href={'/resources/blog/' + post.slug}>
            Read article
          </Link>
        )}
      </div>
    </article>
  )
}
