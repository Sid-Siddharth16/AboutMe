import { useEffect } from 'react'

/**
 * Locks body scroll while `active` is true and restores it on cleanup.
 * The scrollbar gutter is reserved globally in CSS, so locking here does not
 * cause a horizontal layout shift.
 */
export function useLockBodyScroll(active: boolean): void {
  useEffect(() => {
    if (!active) return

    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = original
    }
  }, [active])
}
