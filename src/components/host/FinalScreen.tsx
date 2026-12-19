import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Podium, Stats } from '@/components/Podium'
import { Ranking } from '@/components/Ranking'
import type { FinalView } from '@/types'

const TABS = ['Pódio', 'Ranking completo', 'Estatísticas']
const AUTO_ADVANCE_MS = [8000, 9000]

/** Pódio, ranking completo e estatísticas em sequência, até o apresentador escolher uma aba. */
export function FinalScreen({ final }: { final: FinalView }) {
  const [tab, setTab] = useState(0)
  const [pickedByHost, setPickedByHost] = useState(false)

  useEffect(() => {
    if (pickedByHost || tab >= TABS.length - 1) return
    const timer = window.setTimeout(() => setTab(tab + 1), AUTO_ADVANCE_MS[tab])
    return () => window.clearTimeout(timer)
  }, [tab, pickedByHost])

  const selectTab = (i: number) => {
    setPickedByHost(true)
    setTab(i)
  }

  return (
    <div className="final-screen">
      <div className="final-tabs">
        {TABS.map((label, i) => (
          <button key={label} className={`tab ${tab === i ? 'on' : ''}`} onClick={() => selectTab(i)}>
            {label}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="final-body"
        >
          {tab === 0 && <Podium ranking={final.ranking} />}
          {tab === 1 && <Ranking entries={final.ranking} animateChange={false} />}
          {tab === 2 && <Stats stats={final.stats} />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
