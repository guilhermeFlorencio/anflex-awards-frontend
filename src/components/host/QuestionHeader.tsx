import { Media } from '@/components/Media'

export function QuestionHeader({
  text,
  image,
  big,
  small,
}: {
  text: string
  image: string
  big?: boolean
  small?: boolean
}) {
  return (
    <div className={`q-header ${big ? 'big' : ''} ${small ? 'small' : ''}`}>
      {text && <h1 className="q-text">{text}</h1>}
      {image && <Media src={image} className="q-img" />}
    </div>
  )
}

export function ReadingBar({ start, end, now }: { start: number; end: number; now: number }) {
  const frac = end > start ? Math.min(1, Math.max(0, (now - start) / (end - start))) : 1
  return (
    <div className="reading-bar">
      <div style={{ width: `${frac * 100}%` }} />
    </div>
  )
}
