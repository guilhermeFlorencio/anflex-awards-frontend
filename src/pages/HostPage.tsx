import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { BrandMark } from '@/components/brand/BrandMark'
import { storage } from '@/lib/api'
import { HostControls } from '@/components/host/HostControls'
import { HostStage } from '@/components/host/HostStage'
import { useHostSounds } from '@/hooks/useHostSounds'
import * as sound from '@/lib/sound'
import { useGame, useServerNow } from '@/hooks/useGame'

export function HostPage() {
  const code = (useParams().code ?? '').toUpperCase()
  const token = storage.hostToken(code)
  const { state, status, error, offset, send } = useGame(code, 'host', token)
  const [soundOn, setSoundOn] = useState(sound.soundEnabled())
  const [audioOk, setAudioOk] = useState(sound.audioReady())
  const now = useServerNow(offset)

  useHostSounds(state, offset)

  if (!token || status === 'denied') {
    return (
      <div className="center-msg">
        <h2>Esta tela é do apresentador</h2>
        <p>Ela só abre no navegador que criou a sala {code}.</p>
        <Link className="btn primary" to={`/jogar/${code}`}>
          Entrar como jogador
        </Link>
      </div>
    )
  }
  if (!state) return <div className="center-msg">Conectando…</div>

  const toggleSound = () => {
    const v = !soundOn
    sound.setSoundEnabled(v)
    setSoundOn(v)
    setAudioOk(sound.audioReady())
  }
  const enableAudio = () => {
    sound.unlockAudio()
    setAudioOk(true)
  }

  const q = state.question
  return (
    <div className="host" onClick={audioOk ? undefined : enableAudio}>
      <header className="host-top">
        <BrandMark />
        <div className="pill code-pill">
          Sala <b>{state.code}</b>
        </div>
        {q && state.phase !== 'lobby' && state.phase !== 'finished' && (
          <div className="pill">
            Pergunta {q.index + 1} de {q.total}
            {q.final && <b className="double-tag">×2</b>}
          </div>
        )}
        <div className="spacer" />
        {status !== 'online' && <div className="pill warn">Reconectando…</div>}
        <button className="pill btn-ghost" onClick={toggleSound} title="Som">
          {soundOn ? '🔊' : '🔇'}
        </button>
      </header>
      {soundOn && !audioOk && state.phase !== 'lobby' && (
        <div className="audio-hint">Clique em qualquer lugar para ativar o som</div>
      )}

      <main className="host-main">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${state.phase}-${q?.index ?? -1}`}
            className="host-stage"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <HostStage state={state} now={now} send={send} />
          </motion.div>
        </AnimatePresence>
      </main>

      <HostControls state={state} send={send} />
      {error && <div className="toast">{error}</div>}
    </div>
  )
}
