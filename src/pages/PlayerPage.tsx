import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { storage } from '@/lib/api'
import { JoinForm } from '@/components/player/JoinForm'
import { PlayerStage } from '@/components/player/PlayerStage'
import { useGame } from '@/hooks/useGame'

export function PlayerPage() {
  const code = (useParams().code ?? '').toUpperCase()
  const [token, setToken] = useState<string | null>(() => storage.playerToken(code))
  const { state, status, error, offset, send } = useGame(code, 'player', token)

  if (status === 'removed') {
    return (
      <div className="center-msg">
        <h2>Você foi removido da sala</h2>
        <p>Fale com o apresentador se foi engano.</p>
        <button
          className="btn primary"
          onClick={() => {
            storage.clearPlayer(code)
            location.reload()
          }}
        >
          Entrar de novo
        </button>
      </div>
    )
  }
  if (!token || status === 'denied') {
    return (
      <JoinForm
        code={code}
        onJoined={(t) => {
          storage.setPlayerToken(code, t)
          setToken(t)
        }}
      />
    )
  }
  if (!state || !state.me) return <div className="center-msg">Conectando…</div>

  return (
    <div className="player" style={{ '--me': state.me.color } as React.CSSProperties}>
      <header className="player-top">
        <span className="dot" style={{ background: state.me.color }} />
        <b className="pt-name">{state.me.name}</b>
        <span className="spacer" />
        {status !== 'online' && <span className="pill warn">Reconectando…</span>}
        <span className="pill">{state.me.score.toLocaleString('pt-BR')} pts</span>
      </header>
      <main className="player-main">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${state.phase}-${state.question?.index ?? -1}-${state.me.answer ? 1 : 0}`}
            className="player-stage"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
          >
            <PlayerStage
              state={state}
              me={state.me}
              clockOffset={offset}
              onAnswer={(choice) => send({ type: 'answer', choice })}
            />
          </motion.div>
        </AnimatePresence>
      </main>
      {error && <div className="toast">{error}</div>}
    </div>
  )
}
