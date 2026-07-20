import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { staggerItem } from '../../utils/animations'

interface SectionProps {
  /** Section heading. */
  title: string
  /** Small helper text under the heading. */
  helper?: string
  /** Optional error message for the whole group (e.g. "share at least 3"). */
  error?: string
  children: ReactNode
}

/**
 * A titled block within the form card. Provides consistent heading/helper
 * typography and a slot for a group-level validation message, and animates
 * in as part of the parent's stagger sequence.
 */
export function Section({ title, helper, error, children }: SectionProps) {
  return (
    <motion.section variants={staggerItem} className="flex flex-col gap-4">
      <header className="flex flex-col gap-1">
        <h2 className="text-lg font-bold tracking-tight text-ink">{title}</h2>
        {helper && <p className="text-sm text-ink-muted">{helper}</p>}
      </header>

      {children}

      {error && (
        <p role="alert" className="text-xs font-medium text-danger">
          {error}
        </p>
      )}
    </motion.section>
  )
}
