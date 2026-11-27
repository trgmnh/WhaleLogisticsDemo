import Image from 'next/image'

type Props = {
  src: string
  alt: string
  /** Where the orange container slab peeks out from behind the frame. */
  accent?: 'bottom-left' | 'top-right' | 'none'
  ratio?: string
  sizes?: string
  priority?: boolean
  className?: string
}

/**
 * The site's signature image frame: a rounded parallelogram, cut at the same
 * angle as the whale tail in the logo, with an optional orange slab behind it.
 */
export function SlantFrame({
  src,
  alt,
  accent = 'none',
  ratio = '4 / 5',
  sizes = '(min-width: 1024px) 45vw, 90vw',
  priority,
  className = '',
}: Props) {
  return (
    <div className={`slant ${className}`} data-accent={accent} style={{ aspectRatio: ratio }}>
      {accent !== 'none' ? <span className="slant__slab" aria-hidden="true" /> : null}
      <div className="slant__frame">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="slant__img" />
      </div>
    </div>
  )
}
