import { motion } from 'framer-motion'
import { softSpring, staggerContainer, staggerItem } from '../../utils/animations'
import { Confetti } from './Confetti'

/**
 * The final screen shown after the user clicks Continue. It fully replaces
 * the form: a large animated checkmark, a heading, and a warm closing note,
 * with a subtle confetti burst on entrance.
 */
export function SuccessScreen() {
  return (
    <motion.section
      key="final"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="relative flex min-h-[100dvh] flex-col items-center justify-center px-6 text-center"
    >
      <Confetti />

      {/* Animated success icon: circle pops in, checkmark draws itself. */}
      <motion.div
        variants={staggerItem}
        className="relative mb-8 flex size-24 items-center justify-center rounded-full bg-success/10"
      >
        <motion.span
          className="absolute inset-0 rounded-full bg-success/10"
          initial={{ scale: 1, opacity: 0.6 }}
          animate={{ scale: 1.6, opacity: 0 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
        />
        <motion.svg
          viewBox="0 0 52 52"
          className="size-12 text-success"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <motion.path
            d="M14 27l8 8 16-18"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ ...softSpring, delay: 0.25 }}
          />
        </motion.svg>
      </motion.div>

      <motion.h1
        variants={staggerItem}
        className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
      >
        Response Recorded
      </motion.h1>

      <motion.p
        variants={staggerItem}
        className="mt-4 max-w-md text-balance text-base text-ink-soft"
      >
        Your feedback has been recorded successfully. Thank you for helping
        Siddharth grow.
      </motion.p>
    </motion.section>
  )
}
