import type { Letter } from '@/types'

// A forma ajuda quem não distingue as cores.
export const LETTER_STYLE: Record<Letter, { color: string; shape: string }> = {
  A: { color: '#E8505B', shape: '▲' },
  B: { color: '#2F80ED', shape: '◆' },
  C: { color: '#F2A900', shape: '●' },
  D: { color: '#8E44AD', shape: '■' },
}
