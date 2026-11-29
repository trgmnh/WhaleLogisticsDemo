import styles from './WhaleMark.module.css'

type Props = {
  /** Where the mark sits inside its section. */
  placement?: 'top-right' | 'center-right'
  className?: string
}

/**
 * Dim whale tail watermark for dark sections and the careers band.
 * Drop it in as the first child of a positioned, isolated section (`.section` already is).
 * It clips itself, so the section can keep overflow visible (sticky content, waves).
 * Tune per use with --whale-mark-size, --whale-mark-top, --whale-mark-right, --whale-mark-left and
 * --whale-mark-bottom (set --whale-mark-top: auto to anchor it to the bottom), and
 * --whale-mark-opacity.
 */
export function WhaleMark({ placement = 'top-right', className = '' }: Props) {
  return (
    <span className={`${styles.clip} ${className}`} aria-hidden="true">
      <span className={styles.mark} data-placement={placement} />
    </span>
  )
}
