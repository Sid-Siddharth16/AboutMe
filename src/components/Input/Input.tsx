import { forwardRef, useId } from 'react'
import type { InputHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../utils/cn'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Visible label text. Always rendered for accessibility. */
  label: string
  /** Optionally hide the label visually while keeping it for screen readers. */
  hideLabel?: boolean
  /** Inline validation message; toggles the error styling when present. */
  error?: string
  /** Helper text rendered under the label. */
  hint?: string
  /** Slot rendered on the right of the label row (e.g. a character counter). */
  labelAddon?: ReactNode
  containerClassName?: string
}

/**
 * Accessible single-line text input.
 * Handles its own label association, error/hint wiring via aria-describedby,
 * and error styling. Ref-forwarded so React Hook Form can register it.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      hideLabel = false,
      error,
      hint,
      labelAddon,
      id,
      className,
      containerClassName,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId()
    const inputId = id ?? generatedId
    const errorId = `${inputId}-error`
    const hintId = `${inputId}-hint`

    return (
      <div className={cn('flex flex-col gap-1.5', containerClassName)}>
        <div className="flex items-baseline justify-between gap-3">
          <label
            htmlFor={inputId}
            className={cn(
              'text-sm font-semibold text-ink',
              hideLabel && 'sr-only',
            )}
          >
            {label}
          </label>
          {labelAddon}
        </div>

        {hint && (
          <p id={hintId} className="text-xs text-ink-muted">
            {hint}
          </p>
        )}

        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={
            cn(error && errorId, hint && hintId) || undefined
          }
          className={cn(
            'h-12 w-full rounded-xl2 border bg-surface px-4 text-[15px] text-ink',
            'placeholder:text-ink-muted/70 shadow-soft transition-all duration-200 outline-none',
            'focus:border-brand-400 focus:ring-4 focus:ring-brand-100',
            error
              ? 'border-danger/60 focus:border-danger focus:ring-danger/15'
              : 'border-line',
            className,
          )}
          {...props}
        />

        {error && (
          <p
            id={errorId}
            role="alert"
            className="text-xs font-medium text-danger"
          >
            {error}
          </p>
        )}
      </div>
    )
  },
)

Input.displayName = 'Input'
