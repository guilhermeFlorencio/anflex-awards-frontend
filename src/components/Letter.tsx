import { LETTER_STYLE } from '@/lib/letters'
import type { Letter } from '@/types'

export function LetterBadge({ letter, size = 'md' }: { letter: Letter; size?: 'sm' | 'md' | 'lg' }) {
  const style = LETTER_STYLE[letter]
  return (
    <span className={`letter-badge letter-${size}`} style={{ background: style.color }}>
      <span className="letter-shape">{style.shape}</span>
      <span className="letter-char">{letter}</span>
    </span>
  )
}
