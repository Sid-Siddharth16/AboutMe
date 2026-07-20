import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  EXPECTATION_COUNT,
  MIN_EXPECTATIONS,
  MIN_NEGATIVES,
  MIN_POSITIVES,
  NEGATIVE_COUNT,
  POSITIVE_COUNT,
} from '../constants/form'
import { feedbackSchema } from '../schemas/feedbackSchema'
import type {
  FeedbackInput,
  FeedbackSchema,
} from '../schemas/feedbackSchema'

/** Empty, correctly-sized defaults so field arrays are stable from first render. */
const defaultValues: FeedbackInput = {
  name: '',
  email: '',
  relationship: '',
  positives: new Array<string>(POSITIVE_COUNT).fill(''),
  negatives: new Array<string>(NEGATIVE_COUNT).fill(''),
  expectations: new Array<string>(EXPECTATION_COUNT).fill(''),
}

/** Counts non-empty (trimmed) entries in an array of strings. */
const countFilled = (values: string[] = []): number =>
  values.filter((value) => value.trim().length > 0).length

/**
 * Lightweight email-shape check used only to gate the submit button.
 * Deliberately simple (no backtracking); Zod's `z.email()` is the real
 * validator that runs on submit and drives the inline error message.
 */
const looksLikeEmail = (value = ''): boolean =>
  /^[^\s@]+@[^\s@]+$/.test(value.trim()) && value.includes('.')

/**
 * Encapsulates the feedback form's setup: validation resolver, defaults, and a
 * derived `canSubmit` flag that mirrors the business rules used to enable the
 * submit button (so the UI can disable it live without waiting for a submit).
 */
export function useFeedbackForm() {
  // Three generics: input field-values, context, and transformed output.
  const form = useForm<FeedbackInput, unknown, FeedbackSchema>({
    resolver: zodResolver(feedbackSchema),
    // Validate as the user types so inline messages feel responsive.
    mode: 'onChange',
    defaultValues,
  })

  // Subscription-based watch (compiler-safe) for the fields that drive the
  // submit button's enabled state. Re-renders only when these values change.
  const [name, email, relationship, positives, negatives, expectations] =
    useWatch({
      control: form.control,
      name: [
        'name',
        'email',
        'relationship',
        'positives',
        'negatives',
        'expectations',
      ],
    })

  const canSubmit =
    (name ?? '').trim().length > 0 &&
    looksLikeEmail(email) &&
    relationship !== '' &&
    relationship !== undefined &&
    countFilled(positives) >= MIN_POSITIVES &&
    countFilled(negatives) >= MIN_NEGATIVES &&
    countFilled(expectations) >= MIN_EXPECTATIONS

  return { form, canSubmit }
}
