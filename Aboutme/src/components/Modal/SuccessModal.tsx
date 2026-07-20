import { Modal } from './Modal'
import { Button } from '../Button'

interface SuccessModalProps {
  open: boolean
  /** Called when the user presses Continue. */
  onContinue: () => void
}

/**
 * Confirmation dialog shown after a successful submission.
 * Dismissible via its single Continue button (and, for good UX, Escape /
 * backdrop), which advances the app to the final success screen.
 */
export function SuccessModal({ open, onContinue }: SuccessModalProps) {
  return (
    <Modal
      open={open}
      dismissible
      onClose={onContinue}
      labelledById="success-title"
      describedById="success-body"
      className="text-center"
    >
      <div className="flex flex-col items-center">
        <div
          className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-3xl"
          aria-hidden="true"
        >
          ❤️
        </div>

        <h2 id="success-title" className="text-2xl font-extrabold tracking-tight text-ink">
          Thank You ❤️
        </h2>

        <p id="success-body" className="mt-3 text-[15px] leading-relaxed text-ink-soft">
          Your feedback has been successfully submitted. I truly appreciate your
          honesty and the time you invested in helping me become a better
          person. Thank you for your support.
        </p>

        <Button className="mt-7 w-full" onClick={onContinue}>
          Continue
        </Button>
      </div>
    </Modal>
  )
}
