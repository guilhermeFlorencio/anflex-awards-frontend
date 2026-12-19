import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { RiserArt } from '@/components/brand/RiserArt'
import { ReadingTimeSelect } from '@/components/editor/ReadingTimeSelect'
import { UnlockForm } from '@/components/editor/UnlockForm'
import { useStartRoom } from '@/hooks/useStartRoom'
import { storage } from '@/lib/api'
import { canUse, quizApi, type QuizSummary } from '@/lib/quizzes'

export function Home() {
  const nav = useNavigate()
  const [code, setCode] = useState('')
  const [reading, setReading] = useState(5)
  const [quizzes, setQuizzes] = useState<QuizSummary[]>([])
  const [quizId, setQuizId] = useState('')
  const [unlocked, setUnlocked] = useState<string[]>([])
  const room = useStartRoom()

  useEffect(() => {
    quizApi
      .list()
      .then((list) => {
        setQuizzes(list)
        const last = storage.lastQuiz()
        setQuizId(list.some((q) => q.id === last) ? last! : (list[0]?.id ?? ''))
      })
      .catch(() => setQuizzes([]))
  }, [])

  const quiz = quizzes.find((q) => q.id === quizId)
  const locked = quiz !== undefined && !canUse(quiz) && !unlocked.includes(quiz.id)

  const join = (e: React.FormEvent) => {
    e.preventDefault()
    const c = code.trim().toUpperCase()
    if (c) nav(`/jogar/${c}`)
  }

  return (
    <div className="home">
      <header className="hero">
        <RiserArt />
        <p className="kicker">ANFLEX AWARDS</p>
        <h1 className="logo">Quiz Melhores do Ano</h1>
        <p className="spec-line">DOC. QZ-2026 · REV. A · ENGENHARIA SUBMARINA</p>
      </header>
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
            Quiz
            <select value={quizId} onChange={(e) => setQuizId(e.target.value)}>
              {quizzes.map((q) => (
                <option key={q.id} value={q.id}>
                  {q.name} ({q.questions} {q.questions === 1 ? 'pergunta' : 'perguntas'})
                </option>
              ))}
            </select>
          </label>
          {locked && <UnlockForm compact quizId={quizId} onUnlocked={() => setUnlocked((ids) => [...ids, quizId])} />}
          <ReadingTimeSelect value={reading} onChange={setReading} />
          <button
            className="btn secondary"
            onClick={() => room.start(quizId, reading)}
            disabled={room.busy || !quiz || locked}
          >
            {room.busy ? 'Criando…' : 'Criar sala'}
          </button>
          {room.error && <p className="error">{room.error}</p>}
          <Link className="link" to="/perguntas">
            Criar ou editar perguntas →
          </Link>
        </div>
      </div>
    </div>
  )
}
