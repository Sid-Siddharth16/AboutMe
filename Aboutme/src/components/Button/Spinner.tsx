import { cn } from '../../utils/cn'

interface SpinnerProps {
  className?: string
}

/**
 * A minimal, accessible loading spinner rendered with CSS animation.
 * Kept dependency-free and sized to the surrounding text (1em).
 */
export function Spinner({ className }: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label="Loading"
      className={cn(
        'inline-block size-[1.15em] animate-spin rounded-full border-2 border-current border-t-transparent',
        className,
      )}
    />
  )
}
