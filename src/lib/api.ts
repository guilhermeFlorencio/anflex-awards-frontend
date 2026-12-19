interface RequestOptions {
  method?: string
  body?: unknown
  token?: string | null
}

export class ApiError extends Error {
  readonly status: number

  constructor(message: string, status: number) {
    super(message)
    this.status = status
  }
}

export async function request<T>(path: string, { method, body, token }: RequestOptions = {}): Promise<T> {
  const isFile = body instanceof Blob
  const headers: Record<string, string> = {}
  if (body !== undefined && !isFile) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}`
  const res = await fetch(path, {
    method: method ?? (body === undefined ? 'GET' : 'POST'),
    headers,
    body: body === undefined ? undefined : isFile ? body : JSON.stringify(body),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new ApiError(data.error ?? 'Erro de conexão com o servidor.', res.status)
  return data as T
}

export const api = <T>(path: string, body?: unknown) => request<T>(path, { body })

export function mediaUrl(src: string): string {
  if (!src) return ''
  if (/^(https?:|data:|\/)/.test(src)) return src
  return `/media/${src}`
}

export const storage = {
  hostToken: (code: string) => localStorage.getItem(`quiz:host:${code}`),
  setHostToken: (code: string, t: string) => localStorage.setItem(`quiz:host:${code}`, t),
  playerToken: (code: string) => localStorage.getItem(`quiz:player:${code}`),
  setPlayerToken: (code: string, t: string) => localStorage.setItem(`quiz:player:${code}`, t),
  clearPlayer: (code: string) => localStorage.removeItem(`quiz:player:${code}`),
  quizToken: (id: string) => localStorage.getItem(`quiz:edit:${id}`),
  setQuizToken: (id: string, t: string) => localStorage.setItem(`quiz:edit:${id}`, t),
  clearQuizToken: (id: string) => localStorage.removeItem(`quiz:edit:${id}`),
  lastQuiz: () => localStorage.getItem('quiz:last'),
  setLastQuiz: (id: string) => localStorage.setItem('quiz:last', id),
}
