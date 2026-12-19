import { AnimatePresence, motion } from 'framer-motion'
import { QRCodeSVG } from 'qrcode.react'
import type { GameState } from '@/types'

export function Lobby({ state, onRemove }: { state: GameState; onRemove: (id: number) => void }) {
  const url = `${location.origin}/jogar/${state.code}`
  const players = state.players ?? []
  return (
    <div className="lobby">
      <div className="lobby-join">
        <p>Entre pelo celular ou computador:</p>
        <div className="join-url">{url.replace(/^https?:\/\//, '')}</div>
        <div className="big-code">{state.code}</div>
        <div className="qr">
          <QRCodeSVG value={url} size={220} marginSize={2} />
        </div>
      </div>
      <div className="lobby-players">
        <h2>
          Jogadores <span className="muted">{players.length} de 9</span>
        </h2>
        {players.length === 0 && <p className="muted">Esperando a galera entrar…</p>}
        <ul>
          <AnimatePresence>
            {players.map((p) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                style={{ borderColor: p.color }}
              >
                <span className="dot" style={{ background: p.color }} />
                <span className="lp-name">{p.name}</span>
                {!p.connected && <span className="muted small">offline</span>}
                <button className="remove" title={`Remover ${p.name}`} onClick={() => onRemove(p.id)}>
                  ✕
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <p className="muted small">{state.totalQuestions} perguntas carregadas</p>
      </div>
    </div>
  )
}
