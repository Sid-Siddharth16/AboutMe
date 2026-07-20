import emailjs from '@emailjs/browser'
import type { FeedbackSchema } from '../schemas/feedbackSchema'
import type { SubmissionResult } from '../types/feedback'

/**
 * EmailJS configuration, read from Vite env vars so no secrets are hardcoded.
 * Create a `.env` (see `.env.example`) with:
 *   VITE_EMAILJS_SERVICE_ID
 *   VITE_EMAILJS_TEMPLATE_ID
 *   VITE_EMAILJS_PUBLIC_KEY
 */
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as
  | string
  | undefined
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined

const isConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY)

/** Joins non-empty points into a readable, numbered list for the email body. */
function formatPoints(points: string[]): string {
  const filled = points
    .map((point) => point.trim())
    .filter((point) => point.length > 0)
  if (filled.length === 0) return '—'
  return filled.map((point, index) => `${index + 1}. ${point}`).join('\n')
}

/**
 * Builds the template payload sent to EmailJS. Keys match the placeholders
 * used in the EmailJS template (e.g. {{user_name}}, {{relationship}}).
 */
function buildTemplateParams(data: FeedbackSchema): Record<string, string> {
  return {
    user_name: data.name,
    // `email` / `reply_to` let the EmailJS template address replies back to the
    // respondent (set the template's "Reply To" field to {{reply_to}}).
    email: data.email,
    reply_to: data.email,
    relationship: data.relationship,
    timestamp: new Date().toLocaleString(),
    subject: 'New Feedback Submission',
    message: "Someone has submitted your feedback form.",
    positives: formatPoints(data.positives),
    negatives: formatPoints(data.negatives),
    expectations: formatPoints(data.expectations),
  }
}

/**
 * Sends the feedback notification email.
 *
 * If EmailJS env vars are not configured, the call resolves successfully after
 * a short simulated delay and logs the payload — this keeps the UX fully
 * functional in local/dev/demo environments without credentials.
 */
export async function sendFeedbackEmail(
  data: FeedbackSchema,
): Promise<SubmissionResult> {
  const params = buildTemplateParams(data)

  if (!isConfigured) {
    // Graceful, backend-less fallback for demos without EmailJS keys set.
    console.info('[email] EmailJS not configured — simulating send.', params)
    await new Promise((resolve) => setTimeout(resolve, 900))
    return { ok: true }
  }

  try {
    await emailjs.send(SERVICE_ID!, TEMPLATE_ID!, params, {
      publicKey: PUBLIC_KEY!,
    })
    return { ok: true }
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Failed to send feedback email.'
    console.error('[email] send failed:', message)
    return { ok: false, error: message }
  }
}
