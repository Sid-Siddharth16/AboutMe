import { motion } from 'framer-motion'

const COLORS = ['#8b5cf6', '#c4b5fd', '#10b981', '#f59e0b', '#ef4444']
const PIECES = 14

/**
 * A lightweight, one-shot confetti burst built purely with Framer Motion —
 * no canvas library. Decorative only, so it's hidden from assistive tech.
 */
export function Confetti() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-start justify-center overflow-hidden"
    >
      {Array.from({ length: PIECES }).map((_, index) => {
        const angle = (index / PIECES) * Math.PI - Math.PI / 2
        const distance = 120 + (index % 4) * 40
        const x = Math.cos(angle) * distance
        const y = Math.sin(angle) * distance + 60

        return (
          <motion.span
            key={index}
            className="absolute top-6 size-2.5 rounded-[2px]"
            style={{ backgroundColor: COLORS[index % COLORS.length] }}
            initial={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
            animate={{
              opacity: [1, 1, 0],
              x,
              y,
              rotate: (index % 2 === 0 ? 1 : -1) * 320,
            }}
            transition={{
              duration: 1.1 + (index % 3) * 0.15,
              ease: 'easeOut',
              delay: 0.1,
            }}
          />
        )
      })}
    </div>
  )
}
