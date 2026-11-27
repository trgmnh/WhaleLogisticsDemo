import Image from 'next/image'

const partners = [
  { name: 'FedEx', className: 'fedex' },
  { name: 'MAERSK', className: 'maersk' },
  { name: 'DHL', className: 'dhl' },
  { name: 'amazon', className: 'amazon' },
  { name: 'shopify', className: 'shopify' },
  { name: 'astro', className: 'astro' },
]

export function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Partners and industry recognition">
      <div className="container">
        <p className="trust-strip__eyebrow">Trusted by leading global brands</p>
        <ul className="trust-strip__partners" aria-label="Selected partners">
          {partners.map((partner) => (
            <li
              className={`trust-strip__partner trust-strip__partner--${partner.className}`}
              key={partner.name}
            >
              {partner.name === 'FedEx' ? (
                <>
                  Fed<span>Ex</span>
                </>
              ) : (
                partner.name
              )}
            </li>
          ))}
        </ul>
        <div className="trust-strip__award">
          <span className="trust-strip__rule" aria-hidden="true" />
          <Image
            src="/brand/logo-navy.png"
            alt="Whale Logistics"
            width={280}
            height={91}
            className="trust-strip__whale"
          />
          <Image
            src="/brand/dcn-color.png"
            alt="DCN Australian Shipping and Maritime Industry Awards, Freight Forwarder of the Year 2025"
            width={230}
            height={73}
            className="trust-strip__dcn"
          />
          <span className="trust-strip__rule" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
