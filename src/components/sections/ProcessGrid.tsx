import Image from 'next/image'
import Link from 'next/link'

import { importSteps } from '@/content/site'

function RouteLine({ mobile = false }: { mobile?: boolean }) {
  const path = mobile ? 'M0 0 V100' : 'M100 0 H590 Q600 0 600 12 V288 Q600 300 590 300 H100'

  return (
    <svg
      className={mobile ? 'route__line route__line--mobile' : 'route__line'}
      viewBox={mobile ? '0 0 1 100' : '0 0 600 300'}
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <path d={path} stroke="#f1cdb4" vectorEffect="non-scaling-stroke" />
      <path className="route__laser" d={path} pathLength="100" />
    </svg>
  )
}

export function ProcessGrid() {
  return (
    <>
      <div className="route">
        <RouteLine />
        <RouteLine mobile />
        <ol className="route__grid" aria-label="Cargo process steps" role="list">
          {importSteps.map((step, index) => (
            <li key={step.icon} className="route__step">
              <div className="route__step-header">
                <div className="route__illustration">
                  <Image src={'/images/process/' + step.icon + '.webp'} alt="" fill sizes="72px" />
                </div>
                <span className="route__number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="route__step-copy">
                <h3 className="route__title">{step.title}</h3>
                <p className="route__text">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="route__footer">
        <Link className="btn btn--primary" href="#quote">Get a Quote</Link>
      </div>
    </>
  )
}
