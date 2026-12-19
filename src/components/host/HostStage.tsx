import { motion } from 'framer-motion'
import { Countdown } from '@/components/Countdown'
import { FinalWarning } from '@/components/FinalWarning'
import { Options } from '@/components/Options'
import { Ranking } from '@/components/Ranking'
import { RevealBars } from '@/components/RevealBars'
import { RoundResult } from '@/components/RoundResult'
import { TimerRing } from '@/components/Timer'
import { FinalScreen } from '@/components/host/FinalScreen'
import { Lobby } from '@/components/host/Lobby'
import { QuestionHeader, ReadingBar } from '@/components/host/QuestionHeader'
import type { GameState, Send } from '@/types'

export function HostStage({ state, now, send }: { state: GameState; now: number; send: Send }) {
  switch (state.phase) {
    case 'lobby':
      return <Lobby state={state} onRemove={(id) => send({ type: 'remove', playerId: id })} />
    case 'final_warning':
      return <FinalWarning />
    case 'round_result':
      return <RoundResult entries={state.round ?? []} />
    case 'ranking':
      return (
        <div className="ranking-screen">
          <h2>Ranking</h2>
          <Ranking entries={state.ranking ?? []} />
        </div>
      )
    case 'finished':
      return state.final ? <FinalScreen final={state.final} /> : null
  }

  const question = state.question
  if (!question) return null
  const options = question.options ?? []
  switch (state.phase) {
    case 'reading':
      return (
        <div className="q-reading">
          <QuestionHeader text={question.text} image={question.image} big />
          <ReadingBar start={state.phaseStartedAt} end={state.phaseEndsAt} now={now} />
        </div>
      )
    case 'countdown':
      return (
        <div className="q-countdown">
          {question.final && <FinalWarning compact />}
          <QuestionHeader text={question.text} image={question.image} />
          <Countdown endsAt={state.phaseEndsAt} now={now} />
        </div>
      )
    case 'answering':
      return (
        <div className="q-answering">
          <div className="q-answering-top">
            <QuestionHeader text={question.text} image={question.image} />
            <div className="q-side">
              <TimerRing endsAt={state.phaseEndsAt} total={question.timeLimit * 1000} now={now} />
              <motion.div
                className="answered"
                key={state.answeredCount}
                initial={{ scale: 1.3 }}
                animate={{ scale: 1 }}
              >
                <b>{state.answeredCount}</b>
                <span>de {state.eligibleCount} responderam</span>
              </motion.div>
            </div>
          </div>
          <Options options={options} />
        </div>
      )
    case 'reveal':
      return (
        <div className="q-reveal">
          <QuestionHeader text={question.text} image={question.image} small />
          <div className="q-reveal-body">
            <Options options={options} correct={question.correct} />
            {state.counts && question.correct && <RevealBars counts={state.counts} correct={question.correct} />}
          </div>
        </div>
      )
    default:
      return null
  }
}
