import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { PageHero } from '@/components/sections/PageHero'
import { Label } from '@/components/ui/Label'
import { WhaleMark } from '@/components/ui/WhaleMark'
import { companyPages } from '@/content/companyPages'
import { resourcePages } from '@/content/resources'

import styles from './partners.module.css'

export const metadata: Metadata = {
  title: companyPages.partners.label,
  description: companyPages.partners.description,
}

export default function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Company"
        title="Our partners"
        lede="Fresh ideas, practical experience and shared ambition. Meet the academic and technology partners we work with to move freight forward."
      >
        <Link href="/contact" className="btn btn--primary">
          Partner with Whale <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </PageHero>

      <section className={`section ${styles.partners}`} aria-labelledby="partners-title">
        <div className="container">
          <header className={styles.heading}>
            <Label>Working together</Label>
            <h2 id="partners-title" className="h2">
              Good people. <em>Shared progress.</em>
            </h2>
          </header>

          <article
            id="university-of-wollongong"
            className={styles.partner}
            aria-labelledby="uow-title"
          >
            <div className={styles.photo}>
              <Image
                src="/images/hackathon.webp"
                alt="Students collaborating at the Whale and University of Wollongong hackathon"
                fill
                sizes="(min-width: 901px) 45vw, 90vw"
              />
            </div>
            <div className={styles.copy}>
              <Image
                src="/brand/uow.png"
                alt="University of Wollongong"
                width={96}
                height={79}
                className={styles.uowLogo}
              />
              <p className={styles.category}>Academic partner</p>
              <h3 id="uow-title">Tomorrow’s freight talent, on today’s real problems.</h3>
              <p>
                Our partnership with the University of Wollongong brings students into the world of
                freight. They work on live logistics challenges and turn fresh ideas into practical
                demonstrations.
              </p>
              <p>
                At Hackathon 01, 140 business and computing students formed 26 teams, building and
                pitching working demos in just 48 hours.
              </p>
              <dl className={styles.stats}>
                <div>
                  <dt>48</dt>
                  <dd>hours</dd>
                </div>
                <div>
                  <dt>140</dt>
                  <dd>students</dd>
                </div>
                <div>
                  <dt>26</dt>
                  <dd>teams</dd>
                </div>
              </dl>
              <Link href={`${resourcePages.events.href}#hackathon-title`} className={styles.link}>
                Explore our events <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </article>

          <article
            id="system-squared"
            className={`${styles.partner} ${styles.technology}`}
            aria-labelledby="s2-title"
          >
            <div className={styles.copy}>
              <p className={styles.category}>Technology partner</p>
              <h3 id="s2-title">System Squared</h3>
              <p>
                System Squared is Whale’s technology partner. Technology is part of how we keep
                freight moving, alongside the people who book, clear and deliver each shipment.
              </p>
              <p>
                Explore how Whale approaches shipment visibility, operational automation and system
                integration.
              </p>
              <Link href="/technology" className={styles.link}>
                Explore our technology <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <div className={styles.logoPanel}>
              <Image
                src="/brand/s2.png"
                alt="System Squared"
                width={330}
                height={132}
                className={styles.s2Logo}
              />
            </div>
          </article>
        </div>
      </section>

      <section className="section section--navy" aria-labelledby="partner-contact-title">
        <WhaleMark />
        <div className={`container ${styles.contact}`}>
          <div>
            <Label>Partner with Whale</Label>
            <h2 id="partner-contact-title" className="h2">
              Have an idea we could build on together?
            </h2>
            <p>Talk to our team about academic, technology and industry collaboration.</p>
          </div>
          <Link href="/contact" className="btn btn--primary">
            Let’s talk <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
