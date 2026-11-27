import type { PostCard } from '@/content/site'
import { Label } from '@/components/ui/Label'

import { BlogCard } from '@/components/blog/BlogCard'
import styles from '@/components/blog/Blog.module.css'

export function RelatedPosts({ posts }: { posts: PostCard[] }) {
  if (!posts.length) return null
  return (
    <section className="section section--grey" aria-labelledby="related-title">
      <div className="container">
        <Label>Keep reading</Label>
        <h2 id="related-title" className="h2">
          Related <em>articles.</em>
        </h2>
        <ul className={styles.grid}>
          {posts.map((post) => (
            <li key={post.slug}>
              <BlogCard post={post} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
