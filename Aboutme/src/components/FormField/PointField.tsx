import { useFormContext, useWatch } from 'react-hook-form'
import { Input } from '../Input'
import { CharacterCounter } from '../CharacterCounter'
import { MAX_CHARS , MIN_CHARS} from '../../constants/form'
import type { FeedbackInput } from '../../schemas/feedbackSchema'

/** Field paths that point at an individual, optional 100-char text entry. */
type PointFieldName =
  | `positives.${number}`
  | `negatives.${number}`
  | `expectations.${number}`

interface PointFieldProps {
  /** RHF field path, e.g. `positives.0`. */
  name: PointFieldName
  /** Visible label, e.g. "Positive Point 1". */
  label: string
  placeholder?: string
}

/**
 * A single optional point input with a live character counter in its label
 * row. Reads its own value via `useWatch` so the counter updates on every
 * keystroke without re-rendering the whole form.
 *
 * Requires an enclosing <FormProvider>.
 */
export function PointField({ name, label, placeholder }: PointFieldProps) {
  const { register, control } = useFormContext<FeedbackInput>()

  // Scoped subscription — only this field re-renders as the user types.
  const value = useWatch({ control, name }) ?? ''

  return (
    <Input
      label={label}
      placeholder={placeholder ?? 'Type here…'}
      maxLength={MAX_CHARS}
      minLength={MIN_CHARS}
      // Live counter sits in the label row, aligned to the right.
      labelAddon={<CharacterCounter count={value.length} />}
      {...register(name)}
    />
  )
}
