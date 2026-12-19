import { LetterBadge } from '@/components/Letter'
import { ImageField } from '@/components/editor/ImageField'
import { TIME_LIMITS, type QuestionDraft } from '@/lib/quizzes'
import { LETTERS, type Option } from '@/types'

interface Props {
  index: number
  total: number
  question: QuestionDraft
  onChange: (q: QuestionDraft) => void
  onMove: (delta: -1 | 1) => void
  onRemove: () => void
  upload: (file: File) => Promise<string>
}

export function QuestionCard({ index, total, question: q, onChange, onMove, onRemove, upload }: Props) {
  const set = (patch: Partial<QuestionDraft>) => onChange({ ...q, ...patch })
  const setOption = (i: number, patch: Partial<Option>) =>
    set({ options: q.options.map((o, j) => (j === i ? { ...o, ...patch } : o)) })

  return (
    <article className="q-card">
      <header className="q-head">
        <b>Pergunta {index + 1}</b>
        {q.final && <span className="double-tag">vale o dobro</span>}
        <span className="spacer" />
        <button type="button" className="btn-mini" onClick={() => onMove(-1)} disabled={index === 0} title="Subir">
          ↑
        </button>
        <button
          type="button"
          className="btn-mini"
          onClick={() => onMove(1)}
          disabled={index === total - 1}
          title="Descer"
        >
          ↓
        </button>
        <button type="button" className="btn-mini danger" onClick={onRemove}>
          Excluir
        </button>
      </header>

      <textarea
        value={q.text}
        onChange={(e) => set({ text: e.target.value })}
        placeholder="Texto da pergunta"
        maxLength={300}
        rows={2}
      />
      <ImageField value={q.image} onChange={(image) => set({ image })} upload={upload} />

      <div className="q-options">
        {LETTERS.map((letter, i) => (
          <div key={letter} className={`q-option ${q.correct === letter ? 'correct' : ''}`}>
            <LetterBadge letter={letter} size="sm" />
            <div className="q-option-body">
              <input
                value={q.options[i].text}
                onChange={(e) => setOption(i, { text: e.target.value })}
                placeholder={`Alternativa ${letter}`}
                maxLength={120}
              />
              <ImageField value={q.options[i].image} onChange={(image) => setOption(i, { image })} upload={upload} />
            </div>
            <label className="q-correct" title="Marcar como correta">
              <input
                type="radio"
                name={`correct-${index}`}
                checked={q.correct === letter}
                onChange={() => set({ correct: letter })}
              />
              Correta
            </label>
          </div>
        ))}
      </div>

      <footer className="q-foot">
        <label className="field inline">
          Tempo
          <select value={q.timeLimit} onChange={(e) => set({ timeLimit: Number(e.target.value) as 20 | 30 })}>
            {TIME_LIMITS.map((t) => (
              <option key={t} value={t}>
                {t} segundos
              </option>
            ))}
          </select>
        </label>
        <label className="checkbox">
          <input type="checkbox" checked={q.final} onChange={(e) => set({ final: e.target.checked })} />
          Pergunta final (vale o dobro)
        </label>
      </footer>
    </article>
  )
}
