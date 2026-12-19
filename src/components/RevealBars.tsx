import { motion } from 'framer-motion'
import { LetterBadge } from '@/components/Letter'
import { LETTER_STYLE } from '@/lib/letters'
import { LETTERS, type Letter } from '@/types'

export function RevealBars({ counts, correct }: { counts: Record<Letter, number>; correct: Letter }) {
  const max = Math.max(1, ...Object.values(counts))
  return (
    <div className="reveal-bars">
      {LETTERS.map((l, i) => (
        <div key={l} className={`rb-col ${l === correct ? 'correct' : 'faded'}`}>
          <motion.span
            className="rb-num"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 + i * 0.1 }}
          >
            {counts[l]}
          </motion.span>
          <div className="rb-track">
            <motion.div
              className="rb-bar"
              style={{ background: l === correct ? 'var(--green)' : LETTER_STYLE[l].color }}
              initial={{ height: 0 }}
              animate={{ height: `${Math.max(4, (counts[l] / max) * 100)}%` }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.8, ease: 'easeOut' }}
            />
          </div>
          <LetterBadge letter={l} size="sm" />
        </div>
      ))}
    </div>
  )
}
