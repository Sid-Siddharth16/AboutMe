import type { Variants, Transition } from 'framer-motion'

/**
 * Shared Framer Motion variants and transitions.
 * Centralising these keeps motion consistent and "smooth but not excessive".
 */

/** A soft, premium spring used for most enter/exit transitions. */
export const softSpring: Transition = {
  type: 'spring',
  stiffness: 260,
  damping: 26,
  mass: 0.9,
}

/** Fade + gentle rise, used for screens and cards. */
export const fadeRise: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: softSpring },
  exit: { opacity: 0, y: -12, transition: { duration: 0.25 } },
}

/** Simple fade, used for backdrops/overlays. */
export const fade: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.25 } },
}

/** Modal pop — scales up slightly while fading in. */
export const modalPop: Variants = {
  hidden: { opacity: 0, scale: 0.94, y: 12 },
  visible: { opacity: 1, scale: 1, y: 0, transition: softSpring },
  exit: { opacity: 0, scale: 0.96, y: 8, transition: { duration: 0.22 } },
}

/**
 * Stagger container — reveals children one after another.
 * Pair with `staggerItem` on each child.
 */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
}

/** Child item for a staggered reveal. */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: softSpring },
}

/** Interactive press/hover feedback shared by buttons. */
export const pressable = {
  whileHover: { scale: 1.02, y: -1 },
  whileTap: { scale: 0.97 },
  transition: { type: 'spring', stiffness: 400, damping: 17 },
} as const
