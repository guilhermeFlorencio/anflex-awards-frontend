import { motion } from 'framer-motion'
import { LetterBadge } from '@/components/Letter'
import { formatSeconds } from '@/lib/format'
import type { Letter, MyAnswer } from '@/types'

const SHAKE = [0, -18, 18, -12, 12, -6, 6, 0]

export function PlayerResult({ answer, correctLetter }: { answer?: MyAnswer; correctLetter?: Letter }) {
  if (answer?.correct) {
    return (
      <motion.div
        className="p-result ok"
        initial={{ scale: 0.3, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 12 }}
      >
        <div className="p-result-icon">✓</div>
        <h1>Acertou!</h1>
        <motion.div
          className="p-points"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          +{answer.points.toLocaleString('pt-BR')} pontos
        </motion.div>
        <p>em {formatSeconds(answer.elapsedMs)}</p>
      </motion.div>
    )
  }
  return (
    <motion.div className="p-result bad" animate={{ x: SHAKE }} transition={{ duration: 0.6 }}>
      <div className="p-result-icon">✕</div>
      <h1>{answer ? 'Errou' : 'Sem resposta'}</h1>
      {correctLetter && (
        <p>
          A certa era <LetterBadge letter={correctLetter} size="sm" />
        </p>
      )}
    </motion.div>
  )
}
