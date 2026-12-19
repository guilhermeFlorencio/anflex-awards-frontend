import { motion } from 'framer-motion'
import { LetterBadge } from '@/components/Letter'
import { formatSeconds } from '@/lib/format'
import type { RoundEntry } from '@/types'

export function RoundResult({ entries }: { entries: RoundEntry[] }) {
  const right = entries.filter((e) => e.correct).length
  return (
    <div className="round-result">
      <h2>
        {right === 0
          ? 'Ninguém acertou!'
          : right === entries.length
            ? 'Todo mundo acertou!'
            : `${right} de ${entries.length} acertaram`}
      </h2>
      <ul>
        {entries.map((e, i) => (
          <motion.li
            key={e.playerId}
            className={e.correct ? 'ok' : 'bad'}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.12 }}
          >
            <span className="dot" style={{ background: e.color }} />
            <span className="rr-name">{e.name}</span>
            <span className="rr-choice">{e.choice ? <LetterBadge letter={e.choice} size="sm" /> : '—'}</span>
            <span className="rr-time">{e.answered ? formatSeconds(e.elapsedMs) : 'sem resposta'}</span>
            <span className="rr-points">{e.correct ? `+${e.points}` : '0'}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}
