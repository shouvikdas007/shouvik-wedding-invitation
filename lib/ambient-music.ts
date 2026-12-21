/**
 * A soft, generative wedding melody synthesised with the Web Audio API:
 * a tanpura-style Sa–Pa drone beneath a slow bansuri-like phrase in Raag Bhupali
 * (the pentatonic Sa Re Ga Pa Dha), passed through a gentle synthetic reverb.
 */

const SA = 220 // A3 as Sa

const BHUPALI_RATIOS = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2, 9 / 4, 5 / 2]

export interface MusicEngine {
  start: () => Promise<void>
  setMuted: (muted: boolean) => void
  dispose: () => void
}

function createImpulse(ctx: AudioContext, seconds: number, decay: number) {
  const length = ctx.sampleRate * seconds
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate)
  for (let channel = 0; channel < 2; channel++) {
    const data = impulse.getChannelData(channel)
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay)
    }
  }
  return impulse
}

export function createSynthMusic(volume = 0.16): MusicEngine {
  let ctx: AudioContext | null = null
  let master: GainNode | null = null
  let melodyTimer: ReturnType<typeof setTimeout> | null = null
  let droneTimer: ReturnType<typeof setTimeout> | null = null
  let noteIndex = 0
  let muted = false

  function connectOutput(node: AudioNode, wet: GainNode, dry: GainNode) {
    node.connect(dry)
    node.connect(wet)
  }

  function pluckDrone(freq: number, wet: GainNode, dry: GainNode) {
    if (!ctx) return
    const now = ctx.currentTime
    const env = ctx.createGain()
    env.gain.setValueAtTime(0, now)
    env.gain.linearRampToValueAtTime(0.09, now + 0.08)
    env.gain.exponentialRampToValueAtTime(0.0001, now + 5.5)

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 1400

    for (const [type, mult, gain] of [
      ['sawtooth', 1, 0.35],
      ['triangle', 2, 0.25],
      ['sine', 3, 0.12],
    ] as const) {
      const osc = ctx.createOscillator()
      const g = ctx.createGain()
      osc.type = type
      osc.frequency.value = freq * mult
      osc.detune.value = (Math.random() - 0.5) * 6
      g.gain.value = gain
      osc.connect(g).connect(filter)
      osc.start(now)
      osc.stop(now + 6)
    }
    filter.connect(env)
    connectOutput(env, wet, dry)
  }

  function playFlute(freq: number, duration: number, wet: GainNode, dry: GainNode) {
    if (!ctx) return
    const now = ctx.currentTime
    const env = ctx.createGain()
    env.gain.setValueAtTime(0, now)
    env.gain.linearRampToValueAtTime(0.11, now + 0.35)
    env.gain.setValueAtTime(0.11, now + duration * 0.55)
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration)

    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq * 0.985, now)
    osc.frequency.exponentialRampToValueAtTime(freq, now + 0.25)

    const vibrato = ctx.createOscillator()
    const vibratoDepth = ctx.createGain()
    vibrato.frequency.value = 4.8
    vibratoDepth.gain.value = freq * 0.006
    vibrato.connect(vibratoDepth).connect(osc.frequency)

    const breath = ctx.createOscillator()
    const breathGain = ctx.createGain()
    breath.type = 'triangle'
    breath.frequency.value = freq * 2
    breathGain.gain.value = 0.08
    breath.connect(breathGain).connect(env)

    osc.connect(env)
    connectOutput(env, wet, dry)
    for (const node of [osc, vibrato, breath]) {
      node.start(now)
      node.stop(now + duration + 0.1)
    }
  }

  function scheduleMelody(wet: GainNode, dry: GainNode) {
    const step = [-2, -1, -1, 1, 1, 2, 0][Math.floor(Math.random() * 7)]
    noteIndex = Math.min(BHUPALI_RATIOS.length - 1, Math.max(0, noteIndex + step))
    const restBeforeNext = Math.random() < 0.2
    const duration = 1.4 + Math.random() * 1.8
    playFlute(SA * 2 * BHUPALI_RATIOS[noteIndex], duration, wet, dry)
    melodyTimer = setTimeout(() => scheduleMelody(wet, dry), (duration * 0.8 + (restBeforeNext ? 2.2 : 0.2)) * 1000)
  }

  function scheduleDrone(wet: GainNode, dry: GainNode, cycle = 0) {
    const pattern = [SA * 0.75, SA, SA, SA * 0.5]
    pluckDrone(pattern[cycle % pattern.length], wet, dry)
    droneTimer = setTimeout(() => scheduleDrone(wet, dry, cycle + 1), 1300)
  }

  return {
    async start() {
      if (ctx) {
        await ctx.resume()
        return
      }
      const AudioCtor =
        window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      ctx = new AudioCtor()
      master = ctx.createGain()
      master.gain.value = 0
      master.connect(ctx.destination)

      const reverb = ctx.createConvolver()
      reverb.buffer = createImpulse(ctx, 3.5, 2.5)
      const wet = ctx.createGain()
      wet.gain.value = 0.55
      const dry = ctx.createGain()
      dry.gain.value = 0.6
      wet.connect(reverb).connect(master)
      dry.connect(master)

      master.gain.linearRampToValueAtTime(muted ? 0 : volume, ctx.currentTime + 3)
      scheduleDrone(wet, dry)
      melodyTimer = setTimeout(() => scheduleMelody(wet, dry), 2600)
    },
    setMuted(next) {
      muted = next
      if (!ctx || !master) return
      const now = ctx.currentTime
      master.gain.cancelScheduledValues(now)
      master.gain.setValueAtTime(master.gain.value, now)
      master.gain.linearRampToValueAtTime(next ? 0 : volume, now + 0.8)
    },
    dispose() {
      if (melodyTimer) clearTimeout(melodyTimer)
      if (droneTimer) clearTimeout(droneTimer)
      ctx?.close()
      ctx = null
    },
  }
}

export function createFileMusic(src: string, volume = 0.5): MusicEngine {
  const audio = new Audio(src)
  audio.loop = true
  audio.volume = volume
  audio.preload = 'none'
  return {
    async start() {
      await audio.play()
    },
    setMuted(muted) {
      audio.muted = muted
    },
    dispose() {
      audio.pause()
      audio.src = ''
    },
  }
}
