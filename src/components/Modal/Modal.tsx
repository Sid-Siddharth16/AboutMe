import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'
import { fade, modalPop } from '../../utils/animations'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { useFocusTrap } from '../../hooks/useFocusTrap'

interface ModalProps {
  /** Whether the modal is currently shown. Parent controls this. */
  open: boolean
  /**
   * When true, clicking the backdrop or pressing Escape requests a close.
   * When false (default), the modal is locked and cannot be dismissed by the
   * user — used for the intro modal.
   */
  dismissible?: boolean
  /** Called when a dismissible modal requests to close. */
  onClose?: () => void
  /** Accessible dialog title id target. */
  labelledById?: string
  describedById?: string
  className?: string
  children: ReactNode
}

/**
 * Accessible, animated modal dialog rendered through a portal.
 *
 * Behaviour is fully driven by `dismissible`:
 *  - dismissible=false → no Escape, no backdrop-close (intro modal)
 *  - dismissible=true  → Escape and backdrop click both call onClose
 *
 * Focus is trapped inside and restored on unmount. The parent is responsible
 * for wrapping this in <AnimatePresence> so exit animations run.
 */
export function Modal({
  open,
  dismissible = false,
  onClose,
  labelledById,
  describedById,
  className,
  children,
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null)

  useLockBodyScroll(open)
  useFocusTrap(panelRef, open)

  // Escape handling — only wired up when the modal is dismissible.
  useEffect(() => {
    if (!open || !dismissible) return
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, dismissible, onClose])

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <motion.div
        variants={fade}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={dismissible ? onClose : undefined}
        className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
        aria-hidden="true"
      />

      {/* Panel */}
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledById}
        aria-describedby={describedById}
        tabIndex={-1}
        variants={modalPop}
        initial="hidden"
        animate="visible"
        exit="exit"
        className={cn(
          'relative z-10 w-full max-w-md rounded-xl3 bg-surface p-7 shadow-lift outline-none sm:p-8',
          className,
        )}
      >
        {children}
      </motion.div>
    </div>,
    document.body,
  )
}
