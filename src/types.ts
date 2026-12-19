export type Phase =
  'lobby' | 'final_warning' | 'reading' | 'countdown' | 'answering' | 'reveal' | 'round_result' | 'ranking' | 'finished'

export type Letter = 'A' | 'B' | 'C' | 'D'
export const LETTERS: Letter[] = ['A', 'B', 'C', 'D']

export interface Option {
  text: string
  image: string
}

export interface PlayerView {
  id: number
  name: string
  color: string
  connected: boolean
  waiting: boolean
}

export interface QuestionView {
  index: number
  total: number
  text: string
  image: string
  options?: Option[]
  timeLimit: number
  final: boolean
  correct?: Letter
}

export interface RoundEntry {
  playerId: number
  name: string
  color: string
  answered: boolean
  choice?: Letter
  correct: boolean
  points: number
  elapsedMs: number
}

export interface RankEntry {
  playerId: number
  name: string
  color: string
  score: number
  prevScore: number
  rank: number
  prevRank: number
  correctCount: number
}

export interface Stat {
  key: string
  title: string
  desc: string
  name?: string
  color?: string
  detail: string
}

export interface MyAnswer {
  choice: Letter
  correct?: boolean
  points: number
  elapsedMs: number
}

export interface MeView {
  id: number
  name: string
  color: string
  score: number
  rank: number
  eligible: boolean
  answer?: MyAnswer
}

export interface FinalView {
  ranking: RankEntry[]
  stats: Stat[]
}

export interface GameState {
  type: 'state'
  serverNow: number
  role: 'host' | 'player'
  code: string
  phase: Phase
  phaseStartedAt: number
  phaseEndsAt: number
  answersOpenAt: number
  totalQuestions: number
  players: PlayerView[] | null
  question?: QuestionView
  answeredCount: number
  eligibleCount: number
  counts?: Record<Letter, number>
  round?: RoundEntry[]
  ranking?: RankEntry[]
  final?: FinalView
  me?: MeView
}

export type ClientMessage =
  | { type: 'start' }
  | { type: 'next' }
  | { type: 'end_question' }
  | { type: 'remove'; playerId: number }
  | { type: 'answer'; choice: Letter }

export type Send = (msg: ClientMessage) => void
