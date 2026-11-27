import type { PostCard } from '@/content/site'
import styles from './Blog.module.css'

export function ArticleMeta({
  post,
  showCategory = true,
}: {
  post: PostCard
  showCategory?: boolean
}) {
  const date = post.publishedAt ? new Date(post.publishedAt) : null
  const validDate = date && !Number.isNaN(date.getTime())
  if (!validDate && !(showCategory && post.category)) return null
  return (
    <p className={styles.meta}>
      {validDate && (
        <time dateTime={date.toISOString()}>
          Posted{' '}
          {date.toLocaleDateString('en-AU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            timeZone: 'UTC',
          })}
        </time>
      )}
      {showCategory && post.category && <span>{post.category}</span>}
    </p>
  )
}
