import { useCallback, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { LandingScreen } from './components/LandingScreen'
import { SuccessScreen } from './components/SuccessScreen'
import { IntroModal } from './components/Modal/IntroModal'
import { SuccessModal } from './components/Modal/SuccessModal'
import { FeedbackForm } from './pages/FeedbackForm'
import type { AppStage } from './types/feedback'

/**
 * Top-level orchestrator for the multi-step experience.
 *
 * Flow: landing → (Start) → locked intro modal → form → (submit) → success
 * modal → (Continue) → final "Response Recorded" screen.
 *
 * A single `stage` value drives what's rendered; <AnimatePresence> handles the
 * smooth transitions between stages and modals.
 */
export default function App() {
  const [stage, setStage] = useState<AppStage>('landing')
  const [showSuccessModal, setShowSuccessModal] = useState(false)

  const handleStart = useCallback(() => setStage('intro'), [])
  const handleIntroClosed = useCallback(() => setStage('form'), [])
  const handleSubmitted = useCallback(() => setShowSuccessModal(true), [])
  const handleContinue = useCallback(() => {
    setShowSuccessModal(false)
    setStage('done')
  }, [])

  return (
    <main className="relative min-h-[100dvh]">
      {/* Primary stage content. Only one screen mounts at a time. */}
      <AnimatePresence mode="wait">
        {(stage === 'landing' || stage === 'intro') && (
          <LandingScreen key="landing" onStart={handleStart} />
        )}

        {stage === 'form' && (
          <FeedbackForm key="form" onSubmitted={handleSubmitted} />
        )}

        {stage === 'done' && <SuccessScreen key="done" />}
      </AnimatePresence>

      {/* Locked intro modal — shows over the landing screen for exactly 6s. */}
      <AnimatePresence>
        {stage === 'intro' && <IntroModal open onAutoClose={handleIntroClosed} />}
      </AnimatePresence>

      {/* Success confirmation modal. */}
      <AnimatePresence>
        {showSuccessModal && <SuccessModal open onContinue={handleContinue} />}
      </AnimatePresence>
    </main>
  )
}
