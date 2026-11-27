import Image from 'next/image'

import { Label } from '@/components/ui/Label'
import { SlantFrame } from '@/components/ui/SlantFrame'
import { CEOQuote } from './CEOQuote'

export function About() {
  return (
    <section className="section section--white about" aria-labelledby="about-label">
      <div className="container">
        <div className="about__grid">
          <div className="about__copy">
            <Label id="about-label">Who we are</Label>
            <blockquote className="statement">
              <CEOQuote />
            </blockquote>
            <div className="about__signoff">
              <p>
                <b>Ryan Cummings</b>
                <span>Managing Director, Whale Logistics Australia</span>
              </p>
              <Image
                src="/brand/dcn-color.png"
                alt="DCN Freight Forwarder of the Year 2025"
                width={120}
                height={54}
              />
            </div>
          </div>
          <SlantFrame
            src="/images/ryan.webp"
            alt="Ryan Cummings, Managing Director of Whale Logistics"
            accent="top-right"
            ratio="4 / 5"
            className="about__portrait"
            sizes="(min-width: 1024px) 420px, (min-width: 761px) 40vw, 90vw"
          />
        </div>
      </div>
    </section>
  )
}
