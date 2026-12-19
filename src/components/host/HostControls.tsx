import * as sound from '@/lib/sound'
import type { ClientMessage, GameState, Send } from '@/types'

interface Action {
  label: string
  message: ClientMessage
  variant: 'primary' | 'danger' | 'ghost'
}

function actionFor(state: GameState): Action | null {
  const playerCount = state.players?.length ?? 0
  const isLastQuestion = state.question ? state.question.index + 1 >= state.question.total : false
  switch (state.phase) {
    case 'lobby':
      return {
        label: playerCount ? `Iniciar partida (${playerCount})` : 'Aguardando jogadores',
        message: { type: 'start' },
        variant: 'primary',
      }
    case 'answering':
      return { label: 'Encerrar pergunta', message: { type: 'end_question' }, variant: 'danger' }
    case 'reveal':
    case 'round_result':
      return { label: 'Pular', message: { type: 'next' }, variant: 'ghost' }
    case 'ranking':
      return {
        label: isLastQuestion ? 'Ver resultado final 🏆' : 'Próxima pergunta →',
        message: { type: 'next' },
        variant: 'primary',
      }
    default:
      return null
  }
}

export function HostControls({ state, send }: { state: GameState; send: Send }) {
  const action = actionFor(state)
  if (!action) return null
  const waitingForPlayers = state.phase === 'lobby' && !state.players?.length
  return (
    <footer className="host-controls">
      <button
        className={`btn ${action.variant} big`}
        disabled={waitingForPlayers}
        onClick={() => {
          sound.unlockAudio()
          send(action.message)
        }}
      >
        {action.label}
      </button>
    </footer>
  )
}
