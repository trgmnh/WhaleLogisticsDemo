import { BlockIllustration } from '@/components/ui/BlockIllustration'
import { Label } from '@/components/ui/Label'

const values = ['Integrity', 'Teamwork', 'Innovation', 'Excellence']

export function Mvv({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <section className="mvv-strip" aria-label="Our mission, vision and values">
        <div className="container mvv-strip__grid">
          <article className="mvv-strip__item">
            <BlockIllustration name="mission" />
            <div>
              <h2>Our mission</h2>
              <p>
                To make freight forwarding simple, transparent and a valuable part of our clients’
                business.
              </p>
            </div>
          </article>
          <article className="mvv-strip__item">
            <BlockIllustration name="vision" />
            <div>
              <h2>Our vision</h2>
              <p>To be the most respected freight forwarder in the region.</p>
            </div>
          </article>
          <article className="mvv-strip__item">
            <BlockIllustration name="capacity" />
            <div>
              <h2>Our values</h2>
              <p>Integrity, Teamwork, Innovation and Excellence.</p>
            </div>
          </article>
        </div>
      </section>
    )
  }

  return (
    <section className="section section--grey" aria-labelledby="mvv-title">
      <div className="container">
        <header className="section-head">
          <div>
            <Label>Mission, vision and values</Label>
            <h2 id="mvv-title" className="h2">
              What we <em>stand for.</em>
            </h2>
          </div>
        </header>
        <div className="mvv__grid">
          <div>
            <BlockIllustration name="mission" />
            <h3>Our mission</h3>
            <p>
              To make freight forwarding simple, transparent and a valuable part of our clients’
              businesses.
            </p>
          </div>
          <div>
            <BlockIllustration name="vision" />
            <h3>Our vision</h3>
            <p>
              To be the most respected freight forwarder in the country. Not the biggest, the best
              for our clients.
            </p>
          </div>
          <div>
            <BlockIllustration name="values" />
            <h3>Our values</h3>
            <ul className="mvv__values">
              {values.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
