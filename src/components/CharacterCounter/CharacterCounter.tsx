import { cn } from '../../utils/cn'
import { MAX_CHARS } from '../../constants/form'

interface CharacterCounterProps {
  /** Current number of characters typed. */
  count: number
  /** Maximum allowed characters. Defaults to the shared MAX_CHARS. */
  max?: number
  className?: string
}

/**
 * A small, live "45 / 100" counter.
 * Turns amber as the user nears the limit and red once it's reached, giving
 * gentle visual feedback without blocking input.
 */
export function CharacterCounter({
  count,
  max = MAX_CHARS,
  className,
}: CharacterCounterProps) {
  const isNearLimit = count >= max * 0.9 && count < max
  const isAtLimit = count >= max

  return (
    <span
      // Announce politely so screen readers aren't spammed on every keystroke.
      aria-live="polite"
      className={cn(
        'select-none text-xs font-medium tabular-nums transition-colors',
        isAtLimit
          ? 'text-danger'
          : isNearLimit
            ? 'text-amber-500'
            : 'text-ink-muted',
        className,
      )}
    >
      {count} / {max}
    </span>
  )
}
