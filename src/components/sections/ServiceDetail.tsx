import Link from 'next/link'

import type { ServiceContent } from '@/content/site'

export function ServiceDetail({ service }: { service: ServiceContent }) {
  return (
    <section className="section section--white" aria-label={`${service.title} details`}>
      <div className="container svc-detail">
        <div className="svc-detail__copy">
          <p className="lede">{service.summary}</p>
          <div className="svc-detail__actions">
            <Link className="btn btn--primary btn--lg" href="/contact">
              Request a quote
            </Link>
            <Link className="text-link" href="/contact">
              Talk to a specialist
            </Link>
          </div>
        </div>
        <dl className="svc-detail__meta">
          {service.people ? (
            <div>
              <dt>People</dt>
              <dd>{service.people}</dd>
            </div>
          ) : null}
          {service.platform ? (
            <div>
              <dt>Platform</dt>
              <dd>{service.platform}</dd>
            </div>
          ) : null}
        </dl>
      </div>
    </section>
  )
}
