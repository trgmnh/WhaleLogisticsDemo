import { ArrowLeft } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PortableText, type PortableTextComponents } from 'next-sanity'

import { ArticleMeta } from '@/components/blog/ArticleMeta'
import { RelatedPosts } from '@/components/sections/RelatedPosts'
import { articlePlaceholder } from '@/content/articlePlaceholder'
import { getAllPosts, getPostBySlug } from '@/lib/cms'
import styles from './article.module.css'

type Props = { params: Promise<{ slug: string }> }

const components: PortableTextComponents = {
  block: {
    h1: ({ children, value }) => <h2 id={'section-' + value._key}>{children}</h2>,
    h2: ({ children, value }) => <h2 id={'section-' + value._key}>{children}</h2>,
    h3: ({ children, value }) => <h3 id={'section-' + value._key}>{children}</h3>,
  },
  marks: {
    link: ({ children, value }) => {
      const href = value?.href
      if (typeof href !== 'string' || !/^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(href))
        return <>{children}</>
      return <a href={href}>{children}</a>
    },
  },
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  return { title: post?.title ?? 'Blog', description: post?.excerpt }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const [post, all] = await Promise.all([getPostBySlug(slug), getAllPosts()])
  if (!post) notFound()

  const related = all.filter((p) => p.slug !== slug).slice(0, 3)
  const body = post.body?.length ? post.body : articlePlaceholder
  const headings = body.filter((block) => ['h1', 'h2', 'h3'].includes(block.style ?? ''))

  return (
    <>
      <article className={styles.article}>
        <div className="container">
          <header className={styles.header}>
            <Link className={styles.back} href="/resources/blog">
              <ArrowLeft size={16} aria-hidden="true" /> Back to the blog
            </Link>
            {post.category && <p className={styles.category}>{post.category}</p>}
            <h1>{post.title}</h1>
            <ArticleMeta post={post} showCategory={false} />
          </header>
          <div className={styles.cover}>
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              priority
              sizes="(min-width: 1440px) 1280px, 92vw"
            />
          </div>
          <div className={styles.reading}>
            <div className={styles.body}>
              <p className={styles.intro}>{post.excerpt}</p>
              <PortableText value={body} components={components} />
            </div>
            <aside className={styles.sidebar} aria-label="Article navigation">
              {headings.length > 0 && (
                <nav aria-label="In this article">
                  <h2>In this article</h2>
                  <ul>
                    {headings.map((block) => (
                      <li key={block._key}>
                        <a href={'#section-' + block._key}>
                          {block.children
                            .map((span) => (span._type === 'span' ? span.text : ''))
                            .join('')}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
              <Link className={'text-link ' + styles.allPosts} href="/resources/blog">
                All articles
              </Link>
            </aside>
          </div>
        </div>
      </article>
      <RelatedPosts posts={related} />
    </>
  )
}
