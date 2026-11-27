import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { BlogCard } from '@/components/blog/BlogCard'
import { ArticleMeta } from '@/components/blog/ArticleMeta'
import { QuoteSection } from '@/components/sections/QuoteSection'
import { getAllPosts } from '@/lib/cms'
import styles from '@/components/blog/Blog.module.css'

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Freight forwarding guides, sea freight market updates and Australian customs explainers from the Whale team.',
}

export default async function BlogPage() {
  const [featured, ...posts] = await getAllPosts()
  return (
    <>
      <section className={styles.editorial} aria-labelledby="blog-title">
        <div className="container">
          <h1 className={'label ' + styles.pageTitle} id="blog-title">
            Blog
          </h1>
          <div className={styles.leadLayout}>
            {featured && (
              <article className={styles.featured}>
                <Link
                  href={'/resources/blog/' + featured.slug}
                  className={styles.featureImage}
                  aria-label={featured.title}
                >
                  <Image
                    src={featured.image}
                    alt={featured.imageAlt}
                    fill
                    preload
                    sizes="(min-width: 800px) 55vw, 90vw"
                  />
                  <span className={styles.imageCategory}>{featured.category}</span>
                </Link>
                <div className={styles.featureCopy}>
                  <ArticleMeta post={featured} showCategory={false} />
                  <h2>
                    <Link href={'/resources/blog/' + featured.slug}>{featured.title}</Link>
                  </h2>
                  <p className={styles.excerpt}>{featured.excerpt}</p>
                  <Link
                    className={'text-link ' + styles.cardCta}
                    href={'/resources/blog/' + featured.slug}
                  >
                    Read article
                  </Link>
                </div>
              </article>
            )}
            {posts.length > 0 && (
              <ul className={styles.sideList} aria-label="Latest articles">
                {posts.slice(0, 3).map((post) => (
                  <li key={post.slug}>
                    <BlogCard post={post} compact />
                  </li>
                ))}
              </ul>
            )}
          </div>
          {posts.length > 3 && (
            <section className={styles.moreArticles} aria-labelledby="more-articles-title">
              <h2 id="more-articles-title" className="h2">
                More articles
              </h2>
              <ul className={styles.grid} aria-label="More articles">
                {posts.slice(3).map((post) => (
                  <li key={post.slug}>
                    <BlogCard post={post} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </section>
      <div className={styles.contact}>
        <QuoteSection />
      </div>
    </>
  )
}
