import { useState } from 'react'
import { quizApi } from '@/lib/quizzes'

interface Props {
  quizId: string
  onUnlocked: () => void
  compact?: boolean
}

export function UnlockForm({ quizId, onUnlocked, compact = false }: Props) {
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await quizApi.unlock(quizId, password)
      onUnlocked()
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className={compact ? 'unlock compact' : 'unlock'} onSubmit={submit}>
      <label className="field">
        Senha do quiz
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          autoFocus={!compact}
        />
      </label>
      <button className="btn ghost" disabled={busy || !password}>
        {busy ? 'Conferindo…' : 'Liberar'}
      </button>
      {error && <p className="error">{error}</p>}
    </form>
  )
}
