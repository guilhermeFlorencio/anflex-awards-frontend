import { motion } from 'framer-motion'
import { Stats } from '@/components/Podium'
import { Ranking } from '@/components/Ranking'
import type { FinalView } from '@/types'

const MEDALS = ['🥇', '🥈', '🥉']

export function PlayerFinal({ final, playerId }: { final: FinalView; playerId: number }) {
  const mine = final.ranking.find((entry) => entry.playerId === playerId)
  if (!mine) return null
  return (
    <div className="p-final">
      <motion.div
        className="p-rank"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.3, type: 'spring' }}
      >
        {MEDALS[mine.rank - 1] ?? `${mine.rank}º`}
      </motion.div>
      <h2>
        Você ficou em {mine.rank}º lugar com {mine.score.toLocaleString('pt-BR')} pontos
      </h2>
      <Ranking entries={final.ranking} animateChange={false} highlight={playerId} />
      <Stats stats={final.stats} />
    </div>
  )
}
