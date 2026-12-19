import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { quizApi, type QuizSummary } from '@/lib/quizzes'

export function QuizzesPage() {
  const nav = useNavigate()
  const [quizzes, setQuizzes] = useState<QuizSummary[]>([])
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [fromExample, setFromExample] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    quizApi
      .list()
      .then(setQuizzes)
      .catch((e) => setError(e.message))
  }, [])

  const example = quizzes.find((q) => q.readOnly)

  const create = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      const id = await quizApi.create(name, password, fromExample ? example?.id : undefined)
      nav(`/perguntas/${id}`)
    } catch (err) {
      setError((err as Error).message)
      setBusy(false)
    }
  }

  return (
    <div className="page">
      <header className="page-top">
        <Link className="link" to="/">
          ← Início
        </Link>
        <h1>Perguntas</h1>
      </header>

      <section className="quiz-list">
        {quizzes.map((q) => (
          <Link key={q.id} className="quiz-item" to={`/perguntas/${q.id}`}>
            <b>{q.name}</b>
            <span className="muted small">
              {q.questions} {q.questions === 1 ? 'pergunta' : 'perguntas'}
              {q.readOnly && ' · exemplo, só leitura'}
            </span>
          </Link>
        ))}
      </section>

      <form className="card wide" onSubmit={create}>
        <h2>Novo quiz</h2>
        <p>A senha protege o quiz: só quem souber pode editar e apresentar.</p>
        <label className="field">
          Nome
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={60}
            placeholder="ANFLEX AWARDS 2026"
          />
        </label>
        <label className="field">
          Senha
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            placeholder="Pelo menos 4 caracteres"
          />
        </label>
        {example && (
          <label className="checkbox">
            <input type="checkbox" checked={fromExample} onChange={(e) => setFromExample(e.target.checked)} />
            Começar com as perguntas do exemplo
          </label>
        )}
        <button className="btn primary" disabled={busy || !name.trim() || password.length < 4}>
          {busy ? 'Criando…' : 'Criar quiz'}
        </button>
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  )
}
