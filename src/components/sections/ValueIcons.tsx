/**
 * Illustrated icons for the values strip, in the cargo icon set style:
 * thick navy outlines, pale blue fills, mid-blue and orange accents.
 */

const NAVY = '#0d2b5c'
const PALE = '#e8eef8'
const BLUE = '#5b8bd0'
const ORANGE = '#f7891f'

const line = {
  fill: 'none',
  stroke: NAVY,
  strokeWidth: 3.2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

const shape = (fill: string) => ({ ...line, fill })

function Svg({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      {children}
    </svg>
  )
}

export function IntegrityIcon() {
  return (
    <Svg>
      <path {...shape(PALE)} d="M32 6l20 7v15c0 13-8.5 22-20 27-11.5-5-20-14-20-27V13z" />
      <path fill={BLUE} opacity={0.55} d="M32 13l13 4.6v10.4c0 9-5.5 15.5-13 19.2z" />
      <path {...line} stroke={ORANGE} strokeWidth={4.2} d="M23 31l6.5 6.5L42 24" />
    </Svg>
  )
}

export function TeamworkIcon() {
  return (
    <Svg>
      <path {...shape(PALE)} d="M3 50c0-8 5.4-14 12-14s12 6 12 14z" />
      <path {...shape(PALE)} d="M37 50c0-8 5.4-14 12-14s12 6 12 14z" />
      <circle {...shape(PALE)} cx="15" cy="23" r="6" />
      <circle {...shape(PALE)} cx="49" cy="23" r="6" />
      <path {...shape(ORANGE)} d="M17 55c0-9 6.7-15.5 15-15.5S47 46 47 55z" />
      <circle {...shape(PALE)} cx="32" cy="26" r="8" />
    </Svg>
  )
}

export function InnovationIcon() {
  return (
    <Svg>
      <path {...line} stroke={BLUE} d="M32 3v4M12 11l3 3M52 11l-3 3M6 30h4M54 30h4" />
      <path
        {...shape(PALE)}
        d="M32 10a19 19 0 00-11 34.5c1.6 1.2 2.5 3 2.5 5V51h17v-1.5c0-2 .9-3.8 2.5-5A19 19 0 0032 10z"
      />
      <rect fill={BLUE} x="24" y="51" width="16" height="5" rx="1.5" />
      <path {...line} d="M23.5 51h17M25 56h14M28 61h8" />
      <g transform="translate(32 29) scale(0.82)">
        <path
          fill={ORANGE}
          d="M-2-10h4l.8 3 2.6 1.1 2.8-1.6 2.8 2.8-1.6 2.8L10.5-2l3 .8v4l-3 .8-1.1 2.6 1.6 2.8-2.8 2.8-2.8-1.6L2.8 10.5l-.8 3h-4l-.8-3-2.6-1.1-2.8 1.6-2.8-2.8 1.6-2.8L-10.5 2l-3-.8v-4l3-.8 1.1-2.6-1.6-2.8 2.8-2.8 2.8 1.6L-2.8-7z"
        />
        <circle r="4.1" fill="#fff" />
      </g>
    </Svg>
  )
}

export function ExcellenceIcon() {
  return (
    <Svg>
      <path {...shape(BLUE)} d="M20 4h10l6 18H26z" />
      <path {...shape(NAVY)} d="M44 4H34l-6 18h10z" />
      <circle {...shape(PALE)} cx="32" cy="40" r="19" />
      <circle {...line} stroke={BLUE} strokeWidth={2.4} cx="32" cy="40" r="13" />
      <path
        {...shape(ORANGE)}
        strokeWidth={2.4}
        d="M32 30l3 6.2 6.8.9-5 4.6 1.3 6.7L32 45.1l-6.1 3.3 1.3-6.7-5-4.6 6.8-.9z"
      />
    </Svg>
  )
}
