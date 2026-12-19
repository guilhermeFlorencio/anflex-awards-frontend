import { useCallback, useEffect, useRef, useState } from 'react'
import type { GameState, Send } from '@/types'

type Status = 'connecting' | 'online' | 'offline' | 'removed' | 'denied'

/**
 * Conexão WebSocket com o servidor. Reconecta sozinha: o servidor manda o
 * estado completo a cada conexão, então cair e voltar não perde nada.
 */
export function useGame(code: string, role: 'host' | 'player', token: string | null) {
  const [state, setState] = useState<GameState | null>(null)
  const [status, setStatus] = useState<Status>('connecting')
  const [error, setError] = useState<string | null>(null)
  const [offset, setOffset] = useState(0) // relógio do servidor - relógio local
  const ws = useRef<WebSocket | null>(null)

  useEffect(() => {
    if (!token) return
    let stopped = false
    let retry: number | undefined
    let attempts = 0

    const connect = () => {
      const proto = location.protocol === 'https:' ? 'wss' : 'ws'
      const url = `${proto}://${location.host}/api/ws?room=${encodeURIComponent(code)}&role=${role}&token=${encodeURIComponent(token)}`
      const sock = new WebSocket(url)
      ws.current = sock
      let opened = false
      sock.onopen = () => {
        opened = true
        attempts = 0
        setStatus('online')
      }
      sock.onmessage = (ev) => {
        const msg = JSON.parse(ev.data)
        if (msg.type === 'state') {
          setOffset(msg.serverNow - Date.now())
          setState(msg)
        } else if (msg.type === 'error') {
          setError(msg.message)
          window.setTimeout(() => setError(null), 3500)
        } else if (msg.type === 'removed') {
          stopped = true
          setStatus('removed')
        }
      }
      sock.onclose = () => {
        if (stopped) return
        // Falhou antes de abrir várias vezes: provavelmente token inválido.
        if (!opened && attempts >= 3) {
          setStatus('denied')
        } else {
          setStatus('offline')
        }
        attempts++
        retry = window.setTimeout(connect, Math.min(1000 * attempts, 5000))
      }
    }
    connect()
    const onVisible = () => {
      if (document.visibilityState === 'visible' && ws.current?.readyState !== WebSocket.OPEN) {
        window.clearTimeout(retry)
        connect()
      }
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      stopped = true
      window.clearTimeout(retry)
      document.removeEventListener('visibilitychange', onVisible)
      ws.current?.close()
    }
  }, [code, role, token])

  const send: Send = useCallback((msg) => {
    if (ws.current?.readyState === WebSocket.OPEN) ws.current.send(JSON.stringify(msg))
  }, [])

  return { state, status, error, offset, send }
}

/** Relógio do servidor, atualizado várias vezes por segundo. */
export function useServerNow(offset: number, active = true) {
  const [now, setNow] = useState(() => Date.now() + offset)
  useEffect(() => {
    if (!active) return
    const id = window.setInterval(() => setNow(Date.now() + offset), 100)
    return () => window.clearInterval(id)
  }, [offset, active])
  return now
}
