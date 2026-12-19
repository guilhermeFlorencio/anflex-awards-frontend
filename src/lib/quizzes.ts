import { request, storage } from '@/lib/api'
import { LETTERS, type Letter, type Option } from '@/types'

export interface QuizSummary {
  id: string
  name: string
  questions: number
  readOnly: boolean
}

export interface QuestionDraft {
  text: string
  image: string
  options: Option[]
  correct: Letter | ''
  timeLimit: 20 | 30
  final: boolean
}

export interface Quiz extends QuizSummary {
  list: QuestionDraft[]
}

export const TIME_LIMITS = [20, 30] as const

export function emptyQuestion(): QuestionDraft {
  return {
    text: '',
    image: '',
    options: LETTERS.map(() => ({ text: '', image: '' })),
    correct: '',
    timeLimit: 20,
    final: false,
  }
}

const token = (id: string) => storage.quizToken(id)

export const quizApi = {
  list: () => request<QuizSummary[]>('/api/quizzes'),

  get: (id: string) => request<Quiz>(`/api/quizzes/${id}`, { token: token(id) }),

  async create(name: string, password: string, from?: string) {
    const r = await request<{ id: string; token: string }>('/api/quizzes', {
      body: { name, password, from },
      token: from ? token(from) : null,
    })
    storage.setQuizToken(r.id, r.token)
    return r.id
  },

  async unlock(id: string, password: string) {
    const r = await request<{ token: string }>(`/api/quizzes/${id}/unlock`, { body: { password } })
    storage.setQuizToken(id, r.token)
  },

  save: (id: string, name: string, list: QuestionDraft[]) =>
    request<QuestionDraft[]>(`/api/quizzes/${id}`, { method: 'PUT', body: { name, list }, token: token(id) }),

  async remove(id: string) {
    await request(`/api/quizzes/${id}`, { method: 'DELETE', token: token(id) })
    storage.clearQuizToken(id)
  },

  uploadImage: (id: string, file: File) =>
    request<{ path: string }>(`/api/quizzes/${id}/images`, { body: file, token: token(id) }).then((r) => r.path),

  createRoom: (id: string, readingSecs: number) =>
    request<{ code: string; hostToken: string }>('/api/rooms', {
      body: { quizId: id, readingSecs },
      token: token(id),
    }),
}

export const canUse = (quiz: QuizSummary) => quiz.readOnly || token(quiz.id) !== null
