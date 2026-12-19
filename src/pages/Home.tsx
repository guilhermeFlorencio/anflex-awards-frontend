import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, storage } from '@/lib/api'
import { unlockAudio } from '@/lib/sound'

export function Home() {
  const nav = useNavigate()
  const [code, setCode] = useState('')
  const [reading, setReading] = useState(5)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const create = async () => {
    unlockAudio()
    setBusy(true)
    setError('')
    try {
      const r = await api<{ code: string; hostToken: string }>('/api/rooms', { readingSecs: reading })
      storage.setHostToken(r.code, r.hostToken)
      nav(`/apresentador/${r.code}`)
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  const join = (e: React.FormEvent) => {
    e.preventDefault()
    const c = code.trim().toUpperCase()
    if (c) nav(`/jogar/${c}`)
  }

  return (
    <div className="home">
      <h1 className="logo">
        <span>Quiz</span> Melhores do Ano
      </h1>
      <div className="home-cards">
        <form className="card" onSubmit={join}>
          <h2>Vou jogar</h2>
          <p>Digite o código que aparece na tela do apresentador.</p>
          <input
            className="code-input"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="CÓDIGO"
            maxLength={5}
            autoCapitalize="characters"
            autoComplete="off"
          />
          <button className="btn primary" disabled={!code.trim()}>
            Entrar
          </button>
        </form>
        <div className="card">
          <h2>Vou apresentar</h2>
          <p>Cria a sala e mostra o código e o QR code para os jogadores.</p>
          <label className="field">
            Tempo de leitura antes das alternativas
            <select value={reading} onChange={(e) => setReading(Number(e.target.value))}>
              {[0, 3, 5, 7, 10].map((s) => (
                <option key={s} value={s}>
                  {s} segundos
                </option>
              ))}
            </select>
          </label>
          <button className="btn secondary" onClick={create} disabled={busy}>
            {busy ? 'Criando…' : 'Criar sala'}
          </button>
          {error && <p className="error">{error}</p>}
        </div>
      </div>
    </div>
  )
}
