/**
 * Domain types for the feedback form.
 * These are the single source of truth for the shape of form data and are
 * kept in sync with the Zod schema in `schemas/feedbackSchema.ts`.
 */

/** How the respondent knows Siddharth. */
export type Relationship = 'Co-worker' | 'Friend'

/** The raw values captured by the form. */
export interface FeedbackFormValues {
  name: string
  email: string
  relationship: '' | Relationship
  /** Exactly 5 positive points; individual entries may be empty. */
  positives: string[]
  /** Exactly 5 negative points; individual entries may be empty. */
  negatives: string[]
  /** Exactly 2 expectations; individual entries may be empty. */
  expectations: string[]
}

/** The high-level stage the user is currently on in the experience. */
export type AppStage = 'landing' | 'intro' | 'form' | 'done'

/** Result returned by the email service after attempting a submission. */
export interface SubmissionResult {
  ok: boolean
  error?: string
}
