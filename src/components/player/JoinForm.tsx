import { useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '@/lib/api'

export function JoinForm({ code, onJoined }: { code: string; onJoined: (token: string) => void }) {
  const [name, setName] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setErr('')
    try {
      const r = await api<{ token: string }>(`/api/rooms/${code}/join`, { name })
      onJoined(r.token)
    } catch (ex) {
      setErr((ex as Error).message)
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className="home">
      <h1 className="logo">
        <span>Quiz</span> Melhores do Ano
      </h1>
      <form className="card join-card" onSubmit={submit}>
        <div className="muted">Sala {code}</div>
        <h2>Qual é o seu nome?</h2>
        <input value={name} onChange={(e) => setName(e.target.value)} maxLength={20} autoFocus placeholder="Seu nome" />
        <button className="btn primary" disabled={busy || !name.trim()}>
          {busy ? 'Entrando…' : 'Entrar'}
        </button>
        {err && <p className="error">{err}</p>}
        <Link className="muted small" to="/">
          Outra sala
        </Link>
      </form>
    </div>
  )
}
