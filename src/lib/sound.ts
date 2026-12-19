// Sons gerados na hora com Web Audio: não precisa de arquivo de áudio.
let ctx: AudioContext | null = null
let enabled = localStorage.getItem('quiz:sound') !== 'off'

export function unlockAudio() {
  if (!ctx) ctx = new AudioContext()
  if (ctx.state === 'suspended') void ctx.resume()
}

export function audioReady() {
  return !!ctx && ctx.state === 'running'
}

export function soundEnabled() {
  return enabled
}

export function setSoundEnabled(v: boolean) {
  enabled = v
  localStorage.setItem('quiz:sound', v ? 'on' : 'off')
  if (v) unlockAudio()
}

function blip(freq: number, at: number, dur: number, gain: number, type: OscillatorType = 'square') {
  if (!ctx) return
  const osc = ctx.createOscillator()
  const g = ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, at)
  g.gain.setValueAtTime(0, at)
  g.gain.linearRampToValueAtTime(gain, at + 0.005)
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur)
  osc.connect(g).connect(ctx.destination)
  osc.start(at)
  osc.stop(at + dur + 0.02)
}

/**
 * Tic-tac de fundo até `endsAt` (relógio local, ms). Acelera nos 5 últimos
 * segundos. Devolve uma função que para o som.
 */
export function startTicTac(endsAt: number): () => void {
  if (!enabled || !ctx) return () => {}
  let stopped = false
  let tick = true
  let timer: number | undefined
  const step = () => {
    if (stopped || !ctx) return
    const left = endsAt - Date.now()
    if (left <= 0) return
    const t = ctx.currentTime
    blip(tick ? 1250 : 850, t, 0.05, 0.25)
    tick = !tick
    timer = window.setTimeout(step, left < 5000 ? 250 : 500)
  }
  step()
  return () => {
    stopped = true
    window.clearTimeout(timer)
  }
}

export function playCountdownBeep(final = false) {
  if (!enabled || !ctx) return
  blip(final ? 880 : 440, ctx.currentTime, final ? 0.4 : 0.18, 0.3, 'sine')
}

export function playTimeUp() {
  if (!enabled || !ctx) return
  const t = ctx.currentTime
  blip(220, t, 0.6, 0.35, 'sawtooth')
  blip(165, t + 0.05, 0.7, 0.25, 'sawtooth')
}

export function playReveal() {
  if (!enabled || !ctx) return
  const t = ctx.currentTime
  ;[523, 659, 784, 1047].forEach((f, i) => blip(f, t + i * 0.09, 0.35, 0.22, 'triangle'))
}

export function playFanfare() {
  if (!enabled || !ctx) return
  const t = ctx.currentTime
  const notes = [523, 523, 523, 659, 784, 659, 784, 1047]
  notes.forEach((f, i) => blip(f, t + i * 0.16, 0.3, 0.22, 'triangle'))
}
