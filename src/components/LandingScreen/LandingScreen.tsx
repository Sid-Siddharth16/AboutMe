import { motion } from 'framer-motion'
import { Button } from '../Button'
import { staggerContainer, staggerItem } from '../../utils/animations'

interface LandingScreenProps {
  /** Called when the user presses Start. */
  onStart: () => void
}

/**
 * The first thing a visitor sees. Content is centred both axes with a calm,
 * premium hierarchy: badge → title → subtitle → single primary CTA.
 */
export function LandingScreen({ onStart }: LandingScreenProps) {
  return (
    <motion.section
      key="landing"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="flex min-h-[100dvh] flex-col items-center justify-center px-6 text-center"
    >
      <motion.span
        variants={staggerItem}
        className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-1.5 text-xs font-semibold text-brand-700 shadow-soft backdrop-blur"
      >
        <span className="size-1.5 rounded-full bg-brand-500" />
        A quick, honest feedback form
      </motion.span>

      <motion.h1
        variants={staggerItem}
        className="max-w-2xl text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl md:text-6xl"
      >
        Help Siddharth witth this
      </motion.h1>

      <motion.p
        variants={staggerItem}
        className="mt-5 max-w-md text-balance text-base text-ink-soft sm:text-lg"
      >
        Your honest thoughts — the good and the not-so-good — mean a lot. It
        only takes a couple of minutes.
      </motion.p>

      <motion.div variants={staggerItem} className="mt-10">
        <Button size="lg" onClick={onStart} aria-label="Start the feedback form">
          Start
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 10h12M11 5l5 5-5 5" />
          </svg>
        </Button>
      </motion.div>
    </motion.section>
  )
}
