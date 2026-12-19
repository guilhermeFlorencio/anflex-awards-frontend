import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { QuestionCard } from '@/components/editor/QuestionCard'
import { ReadingTimeSelect } from '@/components/editor/ReadingTimeSelect'
import { UnlockForm } from '@/components/editor/UnlockForm'
import { useStartRoom } from '@/hooks/useStartRoom'
import { ApiError } from '@/lib/api'
import { emptyQuestion, quizApi, type QuestionDraft, type Quiz } from '@/lib/quizzes'

type Load = { status: 'loading' } | { status: 'locked' } | { status: 'error'; message: string } | { status: 'ready' }

export function QuizEditorPage() {
  const { id = '' } = useParams()
  const nav = useNavigate()
  const [load, setLoad] = useState<Load>({ status: 'loading' })
  const [quiz, setQuiz] = useState<Quiz | null>(null)
  const [name, setName] = useState('')
  const [list, setList] = useState<QuestionDraft[]>([])
  const [dirty, setDirty] = useState(false)
  const [saving, setSaving] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [reading, setReading] = useState(5)
  const room = useStartRoom()

  const fetchQuiz = useCallback(() => {
    quizApi
      .get(id)
      .then((q) => {
        setQuiz(q)
        setName(q.name)
        setList(q.list)
        setLoad({ status: 'ready' })
      })
      .catch((e: Error) =>
        setLoad(
          e instanceof ApiError && e.status === 401 ? { status: 'locked' } : { status: 'error', message: e.message },
        ),
      )
  }, [id])

  useEffect(fetchQuiz, [fetchQuiz])

  useEffect(() => {
    if (!dirty) return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  const edit = (next: QuestionDraft[]) => {
    setList(next)
    setDirty(true)
    setNotice('')
  }

  const move = (from: number, delta: -1 | 1) => {
    const next = [...list]
    const [item] = next.splice(from, 1)
    next.splice(from + delta, 0, item)
    edit(next)
  }

  const save = async () => {
    setSaving(true)
    setError('')
    try {
      setList(await quizApi.save(id, name, list))
      setDirty(false)
      setNotice('Salvo!')
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setSaving(false)
    }
  }

  const remove = async () => {
    try {
      await quizApi.remove(id)
      nav('/perguntas')
    } catch (e) {
      setError((e as Error).message)
    }
  }

  const upload = (file: File) => quizApi.uploadImage(id, file)

  if (load.status === 'loading') return <div className="center-msg">Carregando…</div>
  if (load.status === 'error') return <div className="center-msg error">{load.message}</div>
  if (load.status === 'locked')
    return (
      <div className="page narrow">
        <Link className="link" to="/perguntas">
          ← Perguntas
        </Link>
        <div className="card wide">
          <h2>Quiz protegido</h2>
          <p>Digite a senha que foi definida quando o quiz foi criado.</p>
          <UnlockForm quizId={id} onUnlocked={fetchQuiz} />
        </div>
      </div>
    )

  const readOnly = quiz?.readOnly ?? false

  return (
    <div className="page">
      <header className="page-top">
        <Link className="link" to="/perguntas">
          ← Perguntas
        </Link>
        <input
          className="quiz-name"
          value={name}
          onChange={(e) => {
            setName(e.target.value)
            setDirty(true)
          }}
          disabled={readOnly}
          maxLength={60}
        />
      </header>

      {readOnly && (
        <p className="banner">
          Este é o quiz de exemplo e não pode ser editado. Para usar estas perguntas como base,{' '}
          <Link to="/perguntas">crie um quiz novo</Link> e marque "Começar com as perguntas do exemplo".
        </p>
      )}

      <fieldset className="q-list" disabled={readOnly}>
        {list.map((q, i) => (
          <QuestionCard
            key={i}
            index={i}
            total={list.length}
            question={q}
            onChange={(next) => edit(list.map((item, j) => (j === i ? next : item)))}
            onMove={(delta) => move(i, delta)}
            onRemove={() => edit(list.filter((_, j) => j !== i))}
            upload={upload}
          />
        ))}
        {!readOnly && (
          <button type="button" className="btn ghost add-q" onClick={() => edit([...list, emptyQuestion()])}>
            + Adicionar pergunta
          </button>
        )}
      </fieldset>

      <div className="editor-bar">
        {!readOnly && (
          <>
            <button className="btn primary" onClick={save} disabled={saving || !dirty}>
              {saving ? 'Salvando…' : 'Salvar'}
            </button>
            {dirty && <span className="muted small">Alterações não salvas</span>}
            {notice && <span className="ok small">{notice}</span>}
          </>
        )}
        {error && <span className="error small">{error}</span>}
        <span className="spacer" />
        <div className="editor-start">
          <ReadingTimeSelect value={reading} onChange={setReading} />
          <button
            className="btn secondary"
            onClick={() => room.start(id, reading)}
            disabled={room.busy || dirty || list.length === 0}
            title={dirty ? 'Salve antes de criar a sala' : undefined}
          >
            {room.busy ? 'Criando…' : 'Criar sala com este quiz'}
          </button>
        </div>
        {room.error && <span className="error small">{room.error}</span>}
      </div>

      {!readOnly && (
        <div className="danger-zone">
          {confirmDelete ? (
            <>
              <span>Apagar o quiz "{quiz?.name}" e todas as perguntas?</span>
              <button className="btn danger" onClick={remove}>
                Sim, apagar
              </button>
              <button className="btn ghost" onClick={() => setConfirmDelete(false)}>
                Cancelar
              </button>
            </>
          ) : (
            <button className="btn-mini danger" onClick={() => setConfirmDelete(true)}>
              Apagar quiz
            </button>
          )}
        </div>
      )}
    </div>
  )
}
