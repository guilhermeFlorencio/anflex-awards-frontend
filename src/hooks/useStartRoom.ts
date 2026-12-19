import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { storage } from '@/lib/api'
import { quizApi } from '@/lib/quizzes'
import { unlockAudio } from '@/lib/sound'

// Cria a sala com o quiz escolhido e abre a tela do apresentador.
export function useStartRoom() {
  const nav = useNavigate()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const start = async (quizId: string, readingSecs: number) => {
    unlockAudio()
    setBusy(true)
    setError('')
    try {
      const room = await quizApi.createRoom(quizId, readingSecs)
      storage.setHostToken(room.code, room.hostToken)
      storage.setLastQuiz(quizId)
      nav(`/apresentador/${room.code}`)
    } catch (e) {
      setError((e as Error).message)
      setBusy(false)
    }
  }

  return { start, busy, error }
}
