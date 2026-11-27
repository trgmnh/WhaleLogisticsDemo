import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Label } from '@/components/ui/Label'
import { PageHero } from '@/components/sections/PageHero'
import { QuoteSection } from '@/components/sections/QuoteSection'
import { ServiceDetail } from '@/components/sections/ServiceDetail'
import { getServiceBySlug, getServices } from '@/lib/cms'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = await getServiceBySlug(slug)
  return { title: service?.title ?? 'Service', description: service?.summary }
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const [service, all] = await Promise.all([getServiceBySlug(slug), getServices()])
  if (!service) notFound()
  const others = all.filter((s) => s.slug !== slug)

  return (
    <>
      <PageHero eyebrow="Services" title={service.title} />
      <ServiceDetail service={service} />
      {others.length ? (
        <section className="section section--grey" aria-labelledby="others-title">
          <div className="container">
            <Label>Other services</Label>
            <h2 id="others-title" className="h2">
              Keep <em>exploring.</em>
            </h2>
            <nav className="others" aria-label="Other services">
              {others.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`}>
                  {s.title}
                </Link>
              ))}
            </nav>
          </div>
        </section>
      ) : null}
      <QuoteSection />
    </>
  )
}
