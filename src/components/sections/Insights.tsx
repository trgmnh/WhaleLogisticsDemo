import Link from 'next/link'
import type { ReactNode } from 'react'

import type { PostCard } from '@/content/site'
import { Label } from '@/components/ui/Label'

import { BlogCard } from '@/components/blog/BlogCard'
import styles from '@/components/blog/Blog.module.css'
import { QuickAnswers } from './QuickAnswers'

type Props = {
  posts: PostCard[]
  heading?: ReactNode
  showAll?: boolean
  showAnswers?: boolean
}

export function Insights({
  posts,
  heading = (
    <>
      Plain <em>answers</em>
      <br />
      for importers.
    </>
  ),
  showAll = true,
  showAnswers = true,
}: Props) {
  return (
    <section className="section section--grey insights" aria-labelledby="insights-title">
      <div className="container">
        <header className="section-head">
          <div>
            <Label>Blog</Label>
            <h2 id="insights-title" className="h2">
              {heading}
            </h2>
          </div>
          <div className="section-head__aside">
            <p className="lede">
              Sea freight market updates, customs explainers and guides, written by the people who
              move your freight.
            </p>
            {showAll ? (
              <Link href="/resources/blog" className="text-link">
                Read the blog
              </Link>
            ) : null}
          </div>
        </header>

        <ul className={styles.grid} aria-label="Latest blog articles">
          {posts.map((post) => (
            <li key={post.slug}>
              <BlogCard post={post} />
            </li>
          ))}
        </ul>

        {showAnswers ? <QuickAnswers heading="h3" /> : null}
      </div>
    </section>
  )
}
