import { useEffect, useRef } from 'react'
import * as sound from '@/lib/sound'
import type { GameState } from '@/types'

const REVEAL_CHIME_DELAY_MS = 400
const COUNTDOWN_BEEPS_MS = [0, 1000, 2000]

/** Sons da tela do apresentador, que é a que fica projetada para todos. */
export function useHostSounds(state: GameState | null, clockOffset: number) {
  const phase = state?.phase
  const questionIndex = state?.question?.index
  const phaseEndsAt = state?.phaseEndsAt ?? 0
  const lastPhaseKey = useRef('')
  const offsetRef = useRef(clockOffset)

  useEffect(() => {
    offsetRef.current = clockOffset
  }, [clockOffset])

  useEffect(() => {
    if (!phase) return
    const phaseKey = `${phase}-${questionIndex}`
    const enteredNewPhase = lastPhaseKey.current !== '' && lastPhaseKey.current !== phaseKey
    lastPhaseKey.current = phaseKey

    if (phase === 'answering') return sound.startTicTac(phaseEndsAt - offsetRef.current)
    if (!enteredNewPhase) return

    switch (phase) {
      case 'final_warning':
      case 'finished':
        sound.playFanfare()
        return
      case 'reveal': {
        sound.playTimeUp()
        const timer = window.setTimeout(sound.playReveal, REVEAL_CHIME_DELAY_MS)
        return () => window.clearTimeout(timer)
      }
      case 'countdown': {
        const lastBeep = COUNTDOWN_BEEPS_MS.length - 1
        const timers = COUNTDOWN_BEEPS_MS.map((delay, i) =>
          window.setTimeout(() => sound.playCountdownBeep(i === lastBeep), delay),
        )
        return () => timers.forEach(window.clearTimeout)
      }
    }
  }, [phase, questionIndex, phaseEndsAt])
}
