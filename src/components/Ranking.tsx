import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { AnimatedNumber } from '@/components/AnimatedNumber'
import type { RankEntry } from '@/types'

const REORDER_DELAY_MS = 900
const UNRANKED = 99

/**
 * Ranking acumulado. Começa na ordem anterior e, depois de um instante,
 * os nomes trocam de posição com animação enquanto a pontuação sobe.
 */
export function Ranking({
  entries,
  animateChange = true,
  highlight,
}: {
  entries: RankEntry[]
  animateChange?: boolean
  highlight?: number
}) {
  const [settledEntries, setSettledEntries] = useState<RankEntry[] | null>(null)
  const settled = !animateChange || settledEntries === entries
  useEffect(() => {
    if (!animateChange) return
    const timer = window.setTimeout(() => setSettledEntries(entries), REORDER_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [entries, animateChange])

  const ordered = [...entries].sort((a, b) =>
    settled ? a.rank - b.rank : (a.prevRank || UNRANKED) - (b.prevRank || UNRANKED),
  )
  return (
    <ol className="ranking">
      {ordered.map((e, i) => {
        const moved = e.prevRank ? e.prevRank - e.rank : 0
        return (
          <motion.li
            layout
            key={e.playerId}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}
            className={e.playerId === highlight ? 'me' : ''}
            style={{ '--pc': e.color } as React.CSSProperties}
          >
            <span className="rk-pos">{settled ? e.rank : i + 1}º</span>
            <span className="dot" style={{ background: e.color }} />
            <span className="rk-name">{e.name}</span>
            <span className={`rk-move ${settled ? (moved > 0 ? 'up' : moved < 0 ? 'down' : 'same') : 'same'}`}>
              {settled && moved > 0 && (
                <motion.span initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
                  ▲ {moved}
                </motion.span>
              )}
              {settled && moved < 0 && (
                <motion.span initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
                  ▼ {-moved}
                </motion.span>
              )}
              {(!settled || moved === 0) && '–'}
            </span>
            <span className="rk-score">
              {settled ? (
                <AnimatedNumber from={animateChange ? e.prevScore : e.score} to={e.score} />
              ) : (
                e.prevScore.toLocaleString('pt-BR')
              )}
            </span>
          </motion.li>
        )
      })}
    </ol>
  )
}
