'use client'

import Link from 'next/link'
import { useId, useRef, useState } from 'react'

import type { ServiceContent } from '@/content/site'
import { SlantFrame } from '@/components/ui/SlantFrame'

export function ServicesTabs({ services }: { services: ServiceContent[] }) {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const id = useId()
  const s = services[active]

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const dir =
      e.key === 'ArrowDown' || e.key === 'ArrowRight'
        ? 1
        : e.key === 'ArrowUp' || e.key === 'ArrowLeft'
          ? -1
          : 0
    if (!dir) return
    e.preventDefault()
    const next = (i + dir + services.length) % services.length
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="svc">
      <div className="svc__list" role="tablist" aria-label="Services" aria-orientation="vertical">
        {services.map((item, i) => (
          <button
            key={item.slug}
            ref={(el) => {
              tabs.current[i] = el
            }}
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            className="svc__tab"
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {item.title}
          </button>
        ))}
      </div>

      <div
        className="svc__panel"
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${active}`}
      >
        <SlantFrame
          key={s.slug}
          src={s.image}
          alt={s.imageAlt}
          ratio="16 / 11"
          accent="bottom-left"
          className="svc__frame"
          sizes="(min-width: 1024px) 40vw, 90vw"
        />
        <div className="svc__body">
          <h3 className="h3">{s.title}</h3>
          <p>{s.summary}</p>
          <dl className="svc__meta">
            {s.people ? (
              <div>
                <dt>People</dt>
                <dd>{s.people}</dd>
              </div>
            ) : null}
            {s.platform ? (
              <div>
                <dt>Platform</dt>
                <dd>{s.platform}</dd>
              </div>
            ) : null}
          </dl>
          <Link href={`/services/${s.slug}`} className="text-link">
            Details
          </Link>
        </div>
      </div>
    </div>
  )
}
