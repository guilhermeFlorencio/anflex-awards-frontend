import { useRef, useState } from 'react'
import { Media } from '@/components/Media'

interface Props {
  value: string
  onChange: (path: string) => void
  upload: (file: File) => Promise<string>
  label?: string
}

export function ImageField({ value, onChange, upload, label = 'Imagem' }: Props) {
  const input = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const pick = async (file: File | undefined) => {
    if (!file) return
    setBusy(true)
    setError('')
    try {
      onChange(await upload(file))
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(false)
      if (input.current) input.current.value = ''
    }
  }

  return (
    <div className="image-field">
      {value && <Media src={value} className="thumb" />}
      <input
        ref={input}
        type="file"
        accept="image/png,image/jpeg,image/gif,image/webp"
        hidden
        onChange={(e) => pick(e.target.files?.[0])}
      />
      <button type="button" className="btn-mini" onClick={() => input.current?.click()} disabled={busy}>
        {busy ? 'Enviando…' : value ? 'Trocar' : `+ ${label}`}
      </button>
      {value && (
        <button type="button" className="btn-mini" onClick={() => onChange('')}>
          Remover
        </button>
      )}
      {error && <span className="error small">{error}</span>}
    </div>
  )
}
