import { z } from 'zod'
import {
  EXPECTATION_COUNT,
  MAX_CHARS,
  MIN_CHARS,
  MIN_EXPECTATIONS,
  MIN_NEGATIVES,
  MIN_POSITIVES,
  NEGATIVE_COUNT,
  POSITIVE_COUNT,
} from '../constants/form'
import type { Relationship } from '../types/feedback'

/** Counts how many strings in an array are non-empty once trimmed. */
const countFilled = (values: string[]): number =>
  values.filter((value) => value.trim().length > 0).length

/** A single optional point: may be empty, but capped at MAX_CHARS. */
const pointField = z
  .string()
  .max(MAX_CHARS, `Please keep it under ${MAX_CHARS} characters.`)
    .max(MIN_CHARS, `Please keep it under ${MIN_CHARS} characters.`)


/**
 * The full validation schema. Required fields, per-field length limits, and
 * the "minimum filled" rules are all encoded here so validation lives in one
 * place and can be reused by React Hook Form via @hookform/resolvers.
 */
export const feedbackSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Please enter your name.')
    .max(80, 'That name looks a little too long.'),

  email: z
    .string()
    .trim()
    .min(1, 'Please enter your email.')
    .pipe(z.email('Please enter a valid email address.')),

  // Accepts the empty placeholder as *input* but the type-guard refine makes
  // the validated *output* a non-empty Relationship — so the form can start
  // empty while a real choice is still required to pass validation.
  relationship: z
    .enum(['', 'Co-worker', 'Friend'])
    .refine((value): value is Relationship => value !== '', {
      message: 'Please select how you know Siddharth.',
    }),

  positives: z
    .array(pointField)
    .length(POSITIVE_COUNT)
    .refine((values) => countFilled(values) >= MIN_POSITIVES, {
      message: `Please share at least ${MIN_POSITIVES} positive points.`,
    }),

  negatives: z
    .array(pointField)
    .length(NEGATIVE_COUNT)
    .refine((values) => countFilled(values) >= MIN_NEGATIVES, {
      message: `Please share at least ${MIN_NEGATIVES} areas to improve.`,
    }),

  expectations: z
    .array(pointField)
    .length(EXPECTATION_COUNT)
    .refine((values) => countFilled(values) >= MIN_EXPECTATIONS, {
      message: `Please share at least ${MIN_EXPECTATIONS} expectation.`,
    }),
})

/**
 * Input type — the shape the form holds while being edited (relationship may
 * be an empty string). Used as React Hook Form's field-values type.
 */
export type FeedbackInput = z.input<typeof feedbackSchema>

/**
 * Output type — the validated, transformed result handed to the submit
 * handler (relationship narrowed to a real Relationship).
 */
export type FeedbackSchema = z.output<typeof feedbackSchema>
