import Image from 'next/image'
import Link from 'next/link'

import { company } from '@/content/site'
import { getFooter } from '@/lib/cms'
import { SmartLink } from '@/components/ui/SmartLink'
import { WhaleMark } from '@/components/ui/WhaleMark'

import { BriefingForm } from '@/components/forms/BriefingForm'

export async function SiteFooter() {
  const footer = await getFooter()
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <WhaleMark className="site-footer__mark" />
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link href="/" aria-label="Whale Logistics home">
              <Image src="/brand/logo-white.png" alt="" width={190} height={62} />
            </Link>
            <p className="site-footer__tagline">{footer.tagline}</p>
            <address className="site-footer__offices">
              {footer.offices.map((o) => (
                <div key={o.name}>
                  <b>{o.name}</b>
                  <span>{o.address}</span>
                  {o.phone ? <a href={`tel:${o.phone.replace(/\s/g, '')}`}>{o.phone}</a> : null}
                </div>
              ))}
              <div>
                <b>New business</b>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </div>
            </address>
          </div>

          {footer.columns.map((col) => (
            <nav key={col.heading} className="site-footer__col" aria-label={col.heading}>
              <h2>{col.heading}</h2>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <SmartLink link={l} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <BriefingForm />
        </div>

        <div className="site-footer__partners">
          <div>
            <span>Academic partner</span>
            <Image
              src="/brand/uow-white.png"
              alt="University of Wollongong"
              width={84}
              height={69}
            />
          </div>
          <div>
            <span>Technology partner</span>
            <Image src="/brand/s2-white.png" alt="System Squared" width={110} height={44} />
          </div>
          <Image
            src="/brand/dcn-white.png"
            alt="DCN Freight Forwarder of the Year 2025"
            width={110}
            height={49}
          />
        </div>

        <div className="site-footer__bottom">
          <span>
            © {year} {company.legalName}. ABN {company.abn}
          </span>
          <ul>
            {footer.legal.map((l) => (
              <li key={l.label}>
                <SmartLink link={l} />
              </li>
            ))}
            <li>
              <a href={company.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
