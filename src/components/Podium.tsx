import { motion } from 'framer-motion'
import type { RankEntry, Stat } from '@/types'

const CONFETTI_COLORS = ['#FFC93C', '#36C9FF', '#FFFFFF', '#1E7BFF', '#7FE3FF', '#FF8A3D']

function Confetti() {
  const pieces = Array.from({ length: 70 }, (_, i) => i)
  return (
    <div className="confetti" aria-hidden>
      {pieces.map((i) => (
        <motion.span
          key={i}
          style={{ left: `${(i * 37) % 100}%`, background: CONFETTI_COLORS[i % CONFETTI_COLORS.length] }}
          initial={{ y: -40, rotate: 0, opacity: 1 }}
          animate={{ y: '110vh', rotate: 720, opacity: [1, 1, 0.6] }}
          transition={{
            delay: 3 + (i % 14) * 0.15,
            duration: 3.5 + (i % 5) * 0.4,
            ease: 'linear',
            repeat: Infinity,
            repeatDelay: 1,
          }}
        />
      ))}
    </div>
  )
}

export function Podium({ ranking }: { ranking: RankEntry[] }) {
  const slots = [
    { place: 2, e: ranking[1], h: '62%', delay: 1.2 },
    { place: 1, e: ranking[0], h: '88%', delay: 2.4 },
    { place: 3, e: ranking[2], h: '44%', delay: 0.2 },
  ]
  return (
    <div className="podium">
      <Confetti />
      {slots.map(({ place, e, h, delay }) => (
        <div key={place} className={`podium-slot p${place}`}>
          {e && (
            <>
              <motion.div
                className="podium-who"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: delay + 0.6 }}
              >
                {place === 1 && <div className="crown">👑</div>}
                <span className="dot big" style={{ background: e.color }} />
                <div className="podium-name">{e.name}</div>
                <div className="podium-score">{e.score.toLocaleString('pt-BR')} pts</div>
              </motion.div>
              <motion.div
                className="podium-block"
                style={{ borderTopColor: e.color }}
                initial={{ height: 0 }}
                animate={{ height: h }}
                transition={{ delay, duration: 0.8, ease: 'easeOut' }}
              >
                <span>{place}º</span>
              </motion.div>
            </>
          )}
        </div>
      ))}
    </div>
  )
}

const STAT_ICON: Record<string, string> = { fastest: '🤠', nervous: '😬', guess: '🎲', last: '⏱️', tricky: '🪤' }

export function Stats({ stats }: { stats: Stat[] }) {
  return (
    <div className="stats">
      {stats.map((s, i) => (
        <motion.div
          key={s.key}
          className="stat"
          style={{ borderColor: s.color ?? 'var(--line)' }}
          initial={{ opacity: 0, y: 30, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ delay: 0.3 + i * 0.25 }}
        >
          <div className="stat-icon">{STAT_ICON[s.key] ?? '⭐'}</div>
          <div className="stat-title">{s.title}</div>
          <div className="stat-desc">{s.desc}</div>
          {s.name && (
            <div className="stat-who">
              {s.color && <span className="dot" style={{ background: s.color }} />}
              {s.name}
            </div>
          )}
          <div className="stat-detail">{s.detail}</div>
        </motion.div>
      ))}
    </div>
  )
}
