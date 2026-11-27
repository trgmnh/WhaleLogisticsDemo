import { company, offices } from '@/content/site'
import { Label } from '@/components/ui/Label'

import { QuoteForm } from '@/components/forms/QuoteForm'

export function QuoteSection() {
  return (
    <section
      className="section section--white section--wave-top quote"
      id="quote"
      aria-labelledby="quote-title"
    >
      <div className="container quote__grid">
        <div className="quote__copy">
          <Label>Contact and quotes</Label>
          <h2 id="quote-title" className="h2">
            Tell us what
            <br />
            you’re <em>moving.</em>
          </h2>
          <p className="lede">
            Get a quote for sea freight, air freight or customs clearance. A specialist from our
            Sydney or Melbourne office will reply within one business day.
          </p>
          <ul className="contact-list">
            <li>
              <span>New business</span>
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </li>
            <li>
              <span>Phone</span>
              <a href={company.phone.href}>{company.phone.label}</a>
            </li>
            {offices.map((o) => (
              <li key={o.name}>
                <span>{o.name}</span>
                {o.address}
              </li>
            ))}
          </ul>
        </div>
        <QuoteForm />
      </div>
    </section>
  )
}
