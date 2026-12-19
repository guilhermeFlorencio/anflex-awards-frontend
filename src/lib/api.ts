export async function api<T>(path: string, body?: unknown): Promise<T> {
  const res = await fetch(path, {
    method: body === undefined ? 'GET' : 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error ?? 'Erro de conexão com o servidor.')
  return data as T
}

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
}
