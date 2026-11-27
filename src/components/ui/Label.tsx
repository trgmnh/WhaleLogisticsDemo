import Image from 'next/image'

/** Compact section eyebrow with the Whale tail mark. */
export function Label({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <p className="label" id={id}>
      <Image className="label__icon" src="/brand/tail.png" alt="" width={20} height={20} />
      {children}
    </p>
  )
}
