import type { Relationship } from '../types/feedback'

/** Maximum characters allowed per free-text point. */
export const MAX_CHARS = 100
export const MIN_CHARS = 100

/** Number of input fields rendered in each section. */
export const POSITIVE_COUNT = 5
export const NEGATIVE_COUNT = 5
export const EXPECTATION_COUNT = 2

/** Minimum non-empty fields required for the form to be valid. */
export const MIN_POSITIVES = 3
export const MIN_NEGATIVES = 3
export const MIN_EXPECTATIONS = 1

/** How long the intro modal stays on screen before auto-closing (ms). */
export const INTRO_MODAL_DURATION = 6000

/** Dropdown options for the relationship question. */
export const RELATIONSHIP_OPTIONS: readonly Relationship[] = [
  'Co-worker',
  'Friend',
]

/** The verbatim message shown inside the intro modal. */
export const INTRO_MESSAGE: readonly string[] = [
  "Thank you for taking the time to fill this form. I genuinely appreciate the effort you're about to make.",
  "Please answer honestly, Please keep it raw.",
  'Thank you ❤️',
]
