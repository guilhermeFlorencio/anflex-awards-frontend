import { motion } from 'framer-motion'
import { LetterBadge } from '@/components/Letter'
import { Media } from '@/components/Media'
import { LETTER_STYLE } from '@/lib/letters'
import { LETTERS, type Letter, type Option } from '@/types'

interface Props {
  options: Option[]
  correct?: Letter
  onPick?: (letter: Letter) => void
  variant?: 'host' | 'player'
}

const FADED_OPACITY = 0.35
const CORRECT_SCALE = 1.06

/** As 4 alternativas. Na revelação, a correta fica verde e cresce e as outras esmaecem. */
export function Options({ options, correct, onPick, variant = 'host' }: Props) {
  const revealed = correct !== undefined
  const Tag = onPick ? motion.button : motion.div
  return (
    <div className={`options options-${variant}`}>
      {LETTERS.map((letter, i) => {
        const option = options[i]
        const isCorrect = letter === correct
        const isFaded = revealed && !isCorrect
        const classes = ['option', isCorrect && 'correct', isFaded && 'faded', option.image && 'has-image']
        return (
          <Tag
            key={letter}
            className={classes.filter(Boolean).join(' ')}
            style={{ '--opt-color': LETTER_STYLE[letter].color } as React.CSSProperties}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: isFaded ? FADED_OPACITY : 1, y: 0, scale: isCorrect ? CORRECT_SCALE : 1 }}
            transition={{ delay: revealed ? 0 : i * 0.08, type: 'spring', stiffness: 220, damping: 20 }}
            whileTap={onPick ? { scale: 0.94 } : undefined}
            onClick={onPick ? () => onPick(letter) : undefined}
          >
            <LetterBadge letter={letter} />
            <div className="option-body">
              {option.image && <Media src={option.image} className="option-img" />}
              {option.text && <span className="option-text">{option.text}</span>}
            </div>
            {isCorrect && (
              <motion.span className="check" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2 }}>
                ✓
              </motion.span>
            )}
          </Tag>
        )
      })}
    </div>
  )
}
