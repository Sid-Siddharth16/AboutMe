import { useState } from 'react'
import { FormProvider } from 'react-hook-form'
import { motion } from 'framer-motion'
import { Button } from '../../components/Button'
import { Input, Select } from '../../components/Input'
import { Section } from '../../components/Section'
import { PointField } from '../../components/FormField'
import { staggerContainer, staggerItem } from '../../utils/animations'
import {
  EXPECTATION_COUNT,
  NEGATIVE_COUNT,
  POSITIVE_COUNT,
  RELATIONSHIP_OPTIONS,
} from '../../constants/form'
import { useFeedbackForm } from '../../hooks/useFeedbackForm'
import { sendFeedbackEmail } from '../../services/email'
import type { FeedbackSchema } from '../../schemas/feedbackSchema'

interface FeedbackFormProps {
  /** Called after the email notification is sent successfully. */
  onSubmitted: () => void
}

/** Builds an array of numbered field indexes: [0, 1, 2, ...]. */
const indexes = (count: number): number[] =>
  Array.from({ length: count }, (_, i) => i)

/**
 * The main feedback form. Renders as a single premium card with four sections,
 * live validation, per-field character counters, and a submit button that only
 * enables once all business rules pass.
 */
export function FeedbackForm({ onSubmitted }: FeedbackFormProps) {
  const { form, canSubmit } = useFeedbackForm()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form

  // Surfaces a submission-level error (e.g. email send failure).
  const [submitError, setSubmitError] = useState<string | null>(null)

  const onValid = async (data: FeedbackSchema) => {
    setSubmitError(null)
    const result = await sendFeedbackEmail(data)
    if (result.ok) {
      onSubmitted()
    } else {
      setSubmitError(
        result.error ?? 'Something went wrong. Please try again in a moment.',
      )
    }
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
      {/* Page heading above the card. */}
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8 text-center"
      >
        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          Share your feedback
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          Honest and thoughtful — that&apos;s all that matters.
        </p>
      </motion.header>

      <FormProvider {...form}>
        <motion.form
          noValidate
          onSubmit={handleSubmit(onValid)}
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-10 rounded-xl3 border border-line bg-surface p-6 shadow-soft sm:p-9"
        >
          {/* Section 1 — About you */}
          <Section title="About you">
            <div className="flex flex-col gap-5">
              <Input
                label="Your name"
                placeholder="e.g. Alex Morgan"
                autoComplete="name"
                error={errors.name?.message}
                {...register('name')}
              />
              <Input
                label="Your email"
                type="email"
                inputMode="email"
                placeholder="e.g. alex@example.com"
                autoComplete="email"
                error={errors.email?.message}
                {...register('email')}
              />
              <Select
                label="How are you related to Siddharth?"
                placeholder="Select one"
                options={RELATIONSHIP_OPTIONS}
                error={errors.relationship?.message}
                {...register('relationship')}
              />
            </div>
          </Section>

          {/* Section 2 — Positives */}
          <Section
            title="What do you think about Siddharth in a positive manner?"
            helper="Share the qualities you genuinely appreciate."
            error={errors.positives?.root?.message ?? errors.positives?.message}
          >
            <div className="flex flex-col gap-4">
              {indexes(POSITIVE_COUNT).map((i) => (
                <PointField
                  key={`positive-${i}`}
                  name={`positives.${i}`}
                  label={`Positive Point ${i + 1}`}
                />
              ))}
            </div>
          </Section>

          {/* Section 3 — Negatives */}
          <Section
            title="What do you think about Siddharth in a negative manner?"
            helper="Please be honest. Constructive criticism is highly appreciated."
            error={errors.negatives?.root?.message ?? errors.negatives?.message}
          >
            <div className="flex flex-col gap-4">
              {indexes(NEGATIVE_COUNT).map((i) => (
                <PointField
                  key={`negative-${i}`}
                  name={`negatives.${i}`}
                  label={`Negative Point ${i + 1}`}
                />
              ))}
            </div>
          </Section>

          {/* Section 4 — Expectations */}
          <Section
            title="What do you expect from Siddharth?"
            helper="Share what improvements or expectations you have."
            error={
              errors.expectations?.root?.message ??
              errors.expectations?.message
            }
          >
            <div className="flex flex-col gap-4">
              {indexes(EXPECTATION_COUNT).map((i) => (
                <PointField
                  key={`expectation-${i}`}
                  name={`expectations.${i}`}
                  label={`Expectation ${i + 1}`}
                />
              ))}
            </div>
          </Section>

          {/* Submit */}
          <motion.div variants={staggerItem} className="flex flex-col gap-3">
            {submitError && (
              <p role="alert" className="text-center text-sm font-medium text-danger">
                {submitError}
              </p>
            )}
            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={!canSubmit}
              isLoading={isSubmitting}
            >
              Submit Feedback
            </Button>
            {!canSubmit && (
              <p className="text-center text-xs text-ink-muted">
                Fill your name, email, relationship, 3 positives, 3 negatives,
                and 1 expectation to enable submission.
              </p>
            )}
          </motion.div>
        </motion.form>
      </FormProvider>
    </div>
  )
}
