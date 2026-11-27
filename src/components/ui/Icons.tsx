/* Simple 24px stroke icons for the service strip. */
type P = { className?: string }
const base = {
  width: 28,
  height: 28,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

export const ShipIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M3 15l1.5 4h15L21 15H3z" />
    <path d="M6 15v-4h12v4M9 11V8h6v3M12 5v3" />
    <path d="M2 21c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1" />
  </svg>
)
export const PlaneIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M10.5 13.5L3 11l1.5-1.5 8 1 4-4a2.1 2.1 0 013 3l-4 4 1 8L15 23l-2.5-7.5" />
    <path d="M6 18l-2 2M8 16l-2.5-.5M8 16l.5 2.5" />
  </svg>
)
export const ShieldIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z" />
    <path d="M8.5 12l2.5 2.5 4.5-5" />
  </svg>
)
export const TruckIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M2 6h12v10H2zM14 10h4l3 3v3h-7" />
    <circle cx="6" cy="18" r="2" />
    <circle cx="17" cy="18" r="2" />
  </svg>
)
export const ContainerIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="2.5" y="6" width="19" height="12" rx="1" />
    <path d="M6.5 9v6M10 9v6M13.5 9v6M17 9v6" />
  </svg>
)
export const WarehouseIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M3 10.5L12 4l9 6.5V20H3V10.5z" />
    <path d="M7 20v-6h10v6M7 17h10" />
  </svg>
)
