import { Label } from '@/components/ui/Label'
import { WhaleMark } from '@/components/ui/WhaleMark'

type Props = {
  eyebrow: string
  title: string
  lede?: string
  children?: React.ReactNode
}

export function PageHero({ eyebrow, title, lede, children }: Props) {
  return (
    <section className="section section--navy page-hero" aria-labelledby="page-title">
      <div className="ribs" aria-hidden="true" />
      <WhaleMark />
      <div className="container">
        <Label>{eyebrow}</Label>
        <h1 id="page-title" className="display page-hero__title">
          {title}
        </h1>
        {lede ? <p className="lede page-hero__lede">{lede}</p> : null}
        {children ? <div className="page-hero__actions">{children}</div> : null}
      </div>
    </section>
  )
}
