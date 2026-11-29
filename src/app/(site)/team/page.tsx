import type { Metadata } from 'next'
import Image from 'next/image'

import { PageHero } from '@/components/sections/PageHero'
import { Label } from '@/components/ui/Label'
import { departments, managingDirector } from '@/content/team'
import styles from './team.module.css'

export const metadata: Metadata = {
  title: 'Meet the Team',
  description:
    'Meet Ryan Cummings and the people behind Whale Logistics Australia, from bookings and customs clearance to delivery.',
}

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Our people"
        title="Meet the Team"
        lede="Meet the people who book your freight, clear it through customs and get it to your door."
      >
        <a className="btn btn--primary" href="#departments">
          Browse departments
        </a>
      </PageHero>
      <section className={`container ${styles.leader}`} aria-labelledby="managing-director">
        <Image
          className={styles.leaderPortrait}
          src={managingDirector.portrait}
          width={600}
          height={750}
          sizes="(max-width: 860px) 90vw, (max-width: 1400px) 40vw, 500px"
          alt="Ryan Cummings at the Whale Logistics office"
        />
        <div className={styles.leaderCopy}>
          <Label>Our leadership</Label>
          <h2 className={styles.leaderName} id="managing-director">
            {managingDirector.name}
          </h2>
          <p className={styles.leaderRole}>{managingDirector.role}</p>
          <p className={styles.leaderIntroduction}>{managingDirector.introduction}</p>
          <div className={styles.leaderBiography}>
            {managingDirector.biography.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
      <div className={`container ${styles.directory}`} id="departments">
        <nav aria-label="Departments" className={styles.index}>
          <Label>Departments</Label>
          <ul>
            {departments.map(({ id, name }) => (
              <li key={id}>
                <a href={`#${id}`}>{name}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.groups}>
          {departments.map(({ id, name, people }) => (
            <section key={id} aria-labelledby={id}>
              <h2 id={id} className={styles.heading}>
                {name}
              </h2>
              <ul className={styles.grid}>
                {people.map(([person, role, portrait]) => (
                  <li key={person}>
                    <Image
                      className={styles.portrait}
                      src={`/images/team/${portrait}`}
                      width={343}
                      height={451}
                      sizes="(max-width: 680px) 45vw, (max-width: 960px) 30vw, 260px"
                      alt=""
                    />
                    <h3 className={styles.name}>{person}</h3>
                    <p className={styles.role}>{role}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
