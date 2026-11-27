'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './SiteIntro.module.css'

// Decide before the overlay is painted, including on a full page refresh.
const firstVisitScript = `
  (() => {
    try {
      const key = 'whale.site-intro.seen';
      const seen = sessionStorage.getItem(key);
      sessionStorage.setItem(key, '1');
      if (seen || (document.referrer && new URL(document.referrer).origin === location.origin)) return;
      document.currentScript.dataset.showIntro = 'true';
    } catch {
      // If session storage is unavailable, open the page immediately.
    }
  })();
`

export function SiteIntro() {
  const [finished, setFinished] = useState(false)
  const mark = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = mark.current
    if (finished || !svg) return
    if (!svg.getClientRects().length) return

    let hold: number | undefined
    let zoom: Animation | undefined
    const started = performance.now()
    const dismiss = () => setFinished(true)
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')

    function reveal() {
      if (motion.matches || !svg) {
        dismiss()
        return
      }
      hold = window.setTimeout(
        () => {
          // The tail has a clear opening around the centre of the mark.
          // Enlarge that opening until it covers even the viewport corners.
          const width = svg.getBoundingClientRect().width
          if (!width) return dismiss()
          const scale = Math.max(8, Math.hypot(innerWidth, innerHeight) / (width * 0.1))
          svg.dataset.revealing = 'true'
          zoom = svg.animate(
            [1, Math.sqrt(scale), scale].map((size) => ({ transform: `scale(${size})` })),
            { duration: 1100, easing: 'cubic-bezier(.55,.03,.75,1)', fill: 'forwards' },
          )
          zoom.onfinish = dismiss
        },
        Math.max(0, 400 - (performance.now() - started)),
      )
    }

    if (document.readyState === 'complete') reveal()
    else window.addEventListener('load', reveal, { once: true })

    // A stalled external resource must never keep the page covered.
    const deadline = window.setTimeout(dismiss, 5500)
    window.addEventListener('keydown', dismiss, { once: true })
    window.addEventListener('pagehide', dismiss, { once: true })
    return () => {
      window.removeEventListener('load', reveal)
      window.removeEventListener('keydown', dismiss)
      window.removeEventListener('pagehide', dismiss)
      window.clearTimeout(hold)
      window.clearTimeout(deadline)
      zoom?.cancel()
    }
  }, [finished])

  if (finished) return null
  return (
    <>
      <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: firstVisitScript }} />
      <div className={styles.screen} aria-hidden="true">
        <svg ref={mark} className={styles.mark} viewBox="0 0 192 192" focusable="false">
          <path
            fill="var(--navy)"
            fillRule="evenodd"
            d="M-30000-30000h60000v60000h-60000z M96 2a94 94 0 1 0 0 188a94 94 0 1 0 0-188z"
          />
          <circle className={styles.backing} cx="96" cy="96" r="96" fill="var(--navy)" />
          <image href="/brand/tail.png" width="192" height="192" />
        </svg>
        <span className={styles.loadingTrack} />
      </div>
    </>
  )
}
