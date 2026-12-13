import type { CSSProperties } from 'react'

// A one-colour icon drawn in the current text colour. The SVG is used as a
// mask, so the same file works on the light page and on the black bands.
export default function Icon({ src, className }: { src?: string; className?: string }) {
  if (!src) return null
  return (
    <span
      className={className ? `icon ${className}` : 'icon'}
      style={{ '--icon': `url("${src}")` } as CSSProperties}
      aria-hidden="true"
    />
  )
}
