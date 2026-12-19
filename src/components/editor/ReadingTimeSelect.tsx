const READING_OPTIONS = [0, 3, 5, 7, 10]

export function ReadingTimeSelect({ value, onChange }: { value: number; onChange: (secs: number) => void }) {
  return (
    <label className="field">
      Tempo de leitura antes das alternativas
      <select value={value} onChange={(e) => onChange(Number(e.target.value))}>
        {READING_OPTIONS.map((s) => (
          <option key={s} value={s}>
            {s} segundos
          </option>
        ))}
      </select>
    </label>
  )
}
