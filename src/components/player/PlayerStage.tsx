import { motion } from 'framer-motion'
import { Countdown } from '@/components/Countdown'
import { FinalWarning } from '@/components/FinalWarning'
import { LetterBadge } from '@/components/Letter'
import { Media } from '@/components/Media'
import { Options } from '@/components/Options'
import { TimerBar } from '@/components/Timer'
import { PlayerFinal } from '@/components/player/PlayerFinal'
import { PlayerResult } from '@/components/player/PlayerResult'
import type { GameState, Letter, MeView } from '@/types'
import { useServerNow } from '@/hooks/useGame'

interface Props {
  state: GameState
  me: MeView
  clockOffset: number
  onAnswer: (letter: Letter) => void
}

export function PlayerStage({ state, me, clockOffset, onAnswer }: Props) {
  const question = state.question
  const timed = state.phase === 'countdown' || state.phase === 'answering'
  const now = useServerNow(clockOffset, timed)

  if (state.phase === 'finished') return state.final ? <PlayerFinal final={state.final} playerId={me.id} /> : null
  if (state.phase === 'lobby') {
    return (
      <div className="p-wait">
        <motion.div
          className="me-badge"
          style={{ background: me.color }}
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
        >
          {me.name.slice(0, 1).toUpperCase()}
        </motion.div>
        <h2>Você está dentro!</h2>
        <p className="muted">Aguarde o apresentador começar.</p>
      </div>
    )
  }
  if (!me.eligible) {
    return (
      <div className="p-wait">
        <h2>Você entrou no meio da partida</h2>
        <p className="muted">Você joga a partir da próxima pergunta. Fique de olho na tela!</p>
      </div>
    )
  }
  if (!question) return null
  switch (state.phase) {
    case 'final_warning':
      return <FinalWarning compact />
    case 'reading':
      return (
        <div className="p-reading">
          {question.final && <div className="double-tag big">Vale o DOBRO</div>}
          <div className="muted">
            Pergunta {question.index + 1} de {question.total}
          </div>
          {question.text && <h2 className="p-qtext">{question.text}</h2>}
          {question.image && <Media src={question.image} className="p-qimg" />}
          <p className="muted">Leia com atenção…</p>
        </div>
      )
    case 'countdown':
      return (
        <div className="p-reading">
          <p className="muted">Prepare o dedo!</p>
          <Countdown endsAt={state.phaseEndsAt} now={now} />
        </div>
      )
    case 'answering':
      if (me.answer) {
        return (
          <div className="p-wait">
            <LetterBadge letter={me.answer.choice} size="lg" />
            <h2>Resposta enviada!</h2>
            <p className="muted">Aguarde o fim do tempo.</p>
          </div>
        )
      }
      return (
        <div className="p-answer">
          <TimerBar endsAt={state.phaseEndsAt} total={question.timeLimit * 1000} now={now} />
          {question.text && <div className="p-qtext small">{question.text}</div>}
          <Options options={question.options ?? []} onPick={onAnswer} variant="player" />
        </div>
      )
    case 'reveal':
    case 'round_result':
      return <PlayerResult answer={me.answer} correctLetter={question.correct} />
    case 'ranking':
      return (
        <div className="p-wait">
          <motion.div className="p-rank" initial={{ scale: 0.5 }} animate={{ scale: 1 }}>
            {me.rank}º
          </motion.div>
          <h2>{me.score.toLocaleString('pt-BR')} pontos</h2>
          <p className="muted">Olhe o ranking na tela!</p>
        </div>
      )
  }
  return null
}
