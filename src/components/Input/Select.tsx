import { forwardRef, useId } from 'react'
import type { SelectHTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

export interface SelectProps
  extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  error?: string
  /** Placeholder shown as a disabled first option. */
  placeholder?: string
  options: readonly string[]
  containerClassName?: string
}

/**
 * Accessible native dropdown.
 * A native <select> is used deliberately: it's fully keyboard-navigable,
 * works with assistive tech out of the box, and avoids layout shift.
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      error,
      placeholder = 'Select an option',
      options,
      id,
      className,
      containerClassName,
      value,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId()
    const selectId = id ?? generatedId
    const errorId = `${selectId}-error`

    return (
      <div className={cn('flex flex-col gap-1.5', containerClassName)}>
        <label htmlFor={selectId} className="text-sm font-semibold text-ink">
          {label}
        </label>

        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            value={value}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            className={cn(
              'h-12 w-full appearance-none rounded-xl2 border bg-surface pl-4 pr-11 text-[15px] text-ink',
              'shadow-soft transition-all duration-200 outline-none',
              'focus:border-brand-400 focus:ring-4 focus:ring-brand-100',
              // Grey out when the placeholder (empty value) is selected.
              value === '' && 'text-ink-muted',
              error
                ? 'border-danger/60 focus:border-danger focus:ring-danger/15'
                : 'border-line',
              className,
            )}
            {...props}
          >
            <option value="" disabled>
              {placeholder}
            </option>
            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>

          {/* Custom chevron so the control matches the design system. */}
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m5 7.5 5 5 5-5" />
          </svg>
        </div>

        {error && (
          <p id={errorId} role="alert" className="text-xs font-medium text-danger">
            {error}
          </p>
        )}
      </div>
    )
  },
)

Select.displayName = 'Select'
