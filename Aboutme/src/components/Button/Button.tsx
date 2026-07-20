import { forwardRef } from 'react'
import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import type { HTMLMotionProps } from 'framer-motion'
import { cn } from '../../utils/cn'
import { pressable } from '../../utils/animations'
import { Spinner } from './Spinner'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'md' | 'lg'

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: Variant
  size?: Size
  /** Shows a spinner and disables the button while true. */
  isLoading?: boolean
  /** Optional icon rendered before the label. */
  leftIcon?: ReactNode
  children: ReactNode
}

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-brand-600 text-white shadow-lift hover:bg-brand-700 focus-visible:outline-brand-600',
  secondary:
    'bg-surface text-ink border border-line shadow-soft hover:border-brand-300 hover:text-brand-700',
  ghost: 'bg-transparent text-ink-soft hover:bg-brand-50 hover:text-brand-700',
}

const sizeClasses: Record<Size, string> = {
  md: 'h-11 px-5 text-sm',
  lg: 'h-14 px-8 text-base',
}

/**
 * A reusable, accessible, animated button.
 * Uses Framer Motion for subtle hover/press feedback and exposes a loading
 * state that prevents double submissions.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      disabled,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const isDisabled = disabled || isLoading

    return (
      <motion.button
        ref={ref}
        // Only animate when the button is actually interactive.
        {...(isDisabled ? {} : pressable)}
        disabled={isDisabled}
        aria-busy={isLoading}
        className={cn(
          'inline-flex select-none items-center justify-center gap-2 rounded-full font-semibold',
          'transition-colors duration-200 outline-none',
          'disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none',
          variantClasses[variant],
          sizeClasses[size],
          className,
        )}
        {...props}
      >
        {isLoading ? (
          <>
            <Spinner />
            <span>Submitting…</span>
          </>
        ) : (
          <>
            {leftIcon}
            {children}
          </>
        )}
      </motion.button>
    )
  },
)

Button.displayName = 'Button'
