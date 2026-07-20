import { forwardRef, useId } from 'react'
import type { TextareaHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../utils/cn'

export interface TextAreaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
  hideLabel?: boolean
  error?: string
  labelAddon?: ReactNode
  containerClassName?: string
}

/**
 * Accessible multi-line text area with the same look and wiring as Input.
 * Provided for completeness / reuse; the point fields use single-line inputs,
 * but longer free-text answers can drop this in without extra work.
 */
export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  (
    {
      label,
      hideLabel = false,
      error,
      labelAddon,
      id,
      className,
      containerClassName,
      rows = 3,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId()
    const textAreaId = id ?? generatedId
    const errorId = `${textAreaId}-error`

    return (
      <div className={cn('flex flex-col gap-1.5', containerClassName)}>
        <div className="flex items-baseline justify-between gap-3">
          <label
            htmlFor={textAreaId}
            className={cn(
              'text-sm font-semibold text-ink',
              hideLabel && 'sr-only',
            )}
          >
            {label}
          </label>
          {labelAddon}
        </div>

        <textarea
          ref={ref}
          id={textAreaId}
          rows={rows}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            'w-full resize-none rounded-xl2 border bg-surface px-4 py-3 text-[15px] text-ink',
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
          <p id={errorId} role="alert" className="text-xs font-medium text-danger">
            {error}
          </p>
        )}
      </div>
    )
  },
)

TextArea.displayName = 'TextArea'
