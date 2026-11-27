const artwork = {
  'tracking-orbit': (
    <>
      <path d="M32 13c0 6-8 14-8 14s-8-8-8-14a8 8 0 1 1 16 0Z" />
      <circle cx="24" cy="13" r="2.5" />
      <path
        className="block-illustration__accent"
        d="M13 22c-7 1-10 4-10 6 0 4 10 6 21 6s21-2 21-6c0-2-3-5-10-6"
      />
    </>
  ),
  layers: (
    <>
      <path d="m5 11 19-8 19 8-19 8-19-8Z" />
      <path className="block-illustration__accent" d="m5 19 19 8 19-8" />
      <path d="m5 27 19 8 19-8" />
    </>
  ),
  integration: (
    <>
      <path d="m28 11 4-4a8 8 0 0 1 11 11l-8 8a8 8 0 0 1-11 0" />
      <path
        className="block-illustration__accent"
        d="m20 25-4 4A8 8 0 0 1 5 18l8-8a8 8 0 0 1 11 0m-7 13 14-14"
      />
    </>
  ),
  quote: (
    <>
      <path d="M17 7h-5a2 2 0 0 0-2 2v22a2 2 0 0 0 2 2h24a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-5" />
      <rect x="17" y="4" width="14" height="6" rx="2" />
      <path className="block-illustration__accent" d="M17 17h14m-14 5h10m-10 5h7" />
    </>
  ),
  booking: (
    <>
      <rect x="9" y="7" width="30" height="25" rx="3" />
      <path d="M9 15h30M17 4v6m14-6v6" />
      <path className="block-illustration__accent" d="m19 23 4 4 7-7" />
    </>
  ),
  ship: (
    <>
      <path d="M7 22h34l-6 7H13l-6-7Zm5 0V14h20v8m-14-8V7h14v7m4 8V12h4v10" />
      <path
        className="block-illustration__accent"
        d="M17 17v2m5-2v2m5-2v2M7 33q4-3 8 0t9 0 9 0 8 0"
      />
    </>
  ),
  tracking: (
    <>
      <path d="M35 14c0 8-11 18-11 18S13 22 13 14a11 11 0 1 1 22 0Z" />
      <circle cx="24" cy="14" r="4" className="block-illustration__accent" />
      <path className="block-illustration__accent" d="M11 28H7l-3 5h12m21-5h4l3 5H32" />
    </>
  ),
  customs: (
    <>
      <path d="M24 4c5 4 9 5 14 6v8c0 7-6 12-14 15-8-3-14-8-14-15v-8c5-1 9-2 14-6Z" />
      <path className="block-illustration__accent" d="m18 18 4 4 8-8" />
    </>
  ),
  delivery: (
    <>
      <path d="M11 11V8h24v19H22m-7 0h-4v-4m24-11h5l6 7v8h-4m-7 0h1m2-11 4 4h-4z" />
      <circle cx="18.5" cy="27.5" r="3.5" />
      <circle cx="39" cy="27.5" r="3.5" />
      <path className="block-illustration__accent" d="M3 14h15M5 18h11m-9 4h7" />
    </>
  ),
  alert: (
    <>
      <path d="M25 5c-6 0-10 4-10 10 0 5-1 8-5 11h30c-4-3-5-6-5-11 0-6-4-10-10-10Zm-4 25a4 4 0 0 0 8 0" />
      <path className="block-illustration__accent" d="M9 7a13 13 0 0 0-4 9m35-9a13 13 0 0 1 4 9" />
    </>
  ),
  automation: (
    <>
      <rect x="18" y="12" width="12" height="12" rx="2" />
      <path d="M24 12V7m0 17v5M18 18h-8m20 0h8" />
      <g className="block-illustration__accent">
        <circle cx="24" cy="4.5" r="2.5" />
        <circle cx="24" cy="31.5" r="2.5" />
        <circle cx="7.5" cy="18" r="2.5" />
        <circle cx="40.5" cy="18" r="2.5" />
      </g>
    </>
  ),
  capacity: (
    <>
      <path d="M7 7v24h35m-31-1v-9h6v9m4 0V16h6v14m4 0V11h6v19" />
      <path className="block-illustration__accent" d="m12 16 9-6 5 1 9-7m-5 0h5v5" />
    </>
  ),
  mission: (
    <>
      <path d="M37 17a14 14 0 1 1-14-14 14 14 0 0 1 8 2.5M30 18a7 7 0 1 1-7-7" />
      <path className="block-illustration__accent" d="M23 18 39 3m-1 0v6h6" />
    </>
  ),
  vision: (
    <>
      <path d="M4 18S12 8 24 8s20 10 20 10-8 10-20 10S4 18 4 18Z" />
      <circle cx="24" cy="18" r="5" />
      <path className="block-illustration__accent" d="M24 2v3m-11-1 2 3m20-3-2 3" />
    </>
  ),
  values: (
    <>
      <circle cx="24" cy="11" r="4" />
      <path d="M15 30v-4a9 9 0 0 1 18 0v4H15Z" />
      <path
        className="block-illustration__accent"
        d="M10 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm28 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 28H3v-3a7 7 0 0 1 9-7m30 10h3v-3a7 7 0 0 0-9-7"
      />
    </>
  ),
}

export function BlockIllustration({ name }: { name: keyof typeof artwork }) {
  return (
    <span className="block-illustration" aria-hidden="true">
      <svg
        viewBox="0 0 48 36"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {artwork[name]}
      </svg>
    </span>
  )
}
