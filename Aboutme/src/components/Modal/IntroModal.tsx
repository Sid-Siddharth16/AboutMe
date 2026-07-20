import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Modal } from './Modal'
import { INTRO_MESSAGE, INTRO_MODAL_DURATION } from '../../constants/form'

interface IntroModalProps {
  open: boolean
  /** Called automatically once the display duration elapses. */
  onAutoClose: () => void
}

/**
 * A locked, self-dismissing welcome modal.
 *
 * Per spec it cannot be closed by the user in any way — no close/cancel/X,
 * no backdrop click, no Escape. It simply shows for INTRO_MODAL_DURATION and
 * then closes itself. A thin progress bar reassures the reader it will move on.
 */
export function IntroModal({ open, onAutoClose }: IntroModalProps) {
  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(onAutoClose, INTRO_MODAL_DURATION)
    return () => window.clearTimeout(timer)
  }, [open, onAutoClose])

  return (
    <Modal
      open={open}
      dismissible={false}
      labelledById="intro-title"
      describedById="intro-body"
    >
      <div className="flex flex-col">
        <div
          className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-brand-50 text-2xl"
          aria-hidden="true"
        >
          👋
        </div>

        <h2 id="intro-title" className="sr-only">
          A note from Siddharth
        </h2>

        <div id="intro-body" className="space-y-4 text-[15px] leading-relaxed text-ink-soft">
          {INTRO_MESSAGE.map((paragraph, index) => (
            <p
              key={index}
              className={index === 0 ? 'font-semibold text-ink' : undefined}
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Auto-close progress bar (purely informative, aria-hidden). */}
        <div
          className="mt-7 h-1 w-full overflow-hidden rounded-full bg-line"
          aria-hidden="true"
        >
          <motion.div
            className="h-full rounded-full bg-brand-500"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: INTRO_MODAL_DURATION / 1000, ease: 'linear' }}
          />
        </div>
      </div>
    </Modal>
  )
}
