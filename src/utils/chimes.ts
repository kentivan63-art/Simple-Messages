let audioCtx: AudioContext | null = null;
let warmBus: GainNode | null = null;
let lullabyMasterGain: GainNode | null = null;
let lullabyTimer: number | null = null;
let lullabyStarted = false;

/**
 * Generates a warm, natural concert-room stereo reverb impulse response
 * so the felt piano and string pad bloom softly like a real acoustic recording.
 */
function createWarmReverb(ctx: AudioContext, durationSec = 2.4, decay = 2.6): ConvolverNode {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSec);
  const impulse = ctx.createBuffer(2, length, sampleRate);

  for (let ch = 0; ch < 2; ch += 1) {
    const channelData = impulse.getChannelData(ch);
    let prev = 0;
    for (let i = 0; i < length; i += 1) {
      const env = Math.pow(1 - i / length, decay);
      const white = Math.random() * 2 - 1;
      // Gentle low-pass smoothing on the reverb tail for velvet room warmth
      prev = prev * 0.72 + white * 0.28;
      channelData[i] = prev * env * 0.55;
    }
  }

  const convolver = ctx.createConvolver();
  convolver.buffer = impulse;
  return convolver;
}

function getAudioEngine(): { ctx: AudioContext; destination: AudioNode } | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;

  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }

  if (!warmBus && audioCtx) {
    const bus = audioCtx.createGain();
    bus.gain.setValueAtTime(1, audioCtx.currentTime);

    const lowpass = audioCtx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(1650, audioCtx.currentTime);
    lowpass.Q.setValueAtTime(0.5, audioCtx.currentTime);

    const dryGain = audioCtx.createGain();
    dryGain.gain.setValueAtTime(0.68, audioCtx.currentTime);

    const wetGain = audioCtx.createGain();
    wetGain.gain.setValueAtTime(0.42, audioCtx.currentTime);

    const reverb = createWarmReverb(audioCtx);

    bus.connect(lowpass);
    lowpass.connect(dryGain);
    lowpass.connect(reverb);
    reverb.connect(wetGain);

    dryGain.connect(audioCtx.destination);
    wetGain.connect(audioCtx.destination);

    warmBus = bus;
  }

  return audioCtx && warmBus ? { ctx: audioCtx, destination: warmBus } : null;
}

/**
 * Warm felt-piano voice with gentle hammer softness and natural pedal decay.
 */
function playFeltPianoNote(
  ctx: AudioContext,
  destination: AudioNode,
  freq: number,
  startTime: number,
  duration: number,
  volume: number
) {
  const fundamental = ctx.createOscillator();
  const warmOvertone = ctx.createOscillator();
  const body = ctx.createOscillator();
  const gain = ctx.createGain();
  const overtoneGain = ctx.createGain();
  const bodyGain = ctx.createGain();

  fundamental.type = 'sine';
  fundamental.frequency.setValueAtTime(freq, startTime);

  warmOvertone.type = 'triangle';
  warmOvertone.frequency.setValueAtTime(freq * 2, startTime);

  body.type = 'sine';
  body.frequency.setValueAtTime(freq * 0.5, startTime);

  // Gentle 40ms felt hammer attack so nothing clicks or startles
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.04);
  gain.gain.exponentialRampToValueAtTime(volume * 0.42, startTime + duration * 0.45);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  overtoneGain.gain.setValueAtTime(0.14, startTime);
  overtoneGain.gain.exponentialRampToValueAtTime(0.02, startTime + duration * 0.5);

  bodyGain.gain.setValueAtTime(0.18, startTime);

  fundamental.connect(gain);
  warmOvertone.connect(overtoneGain);
  overtoneGain.connect(gain);
  body.connect(bodyGain);
  bodyGain.connect(gain);
  gain.connect(destination);

  fundamental.start(startTime);
  warmOvertone.start(startTime);
  body.start(startTime);

  const stopAt = startTime + duration + 0.08;
  fundamental.stop(stopAt);
  warmOvertone.stop(stopAt);
  body.stop(stopAt);
}

/**
 * Soft chamber string pad for emotional chord warmth underneath the melody.
 */
function playWarmStringChord(
  ctx: AudioContext,
  destination: AudioNode,
  freqs: number[],
  startTime: number,
  duration: number,
  volume: number
) {
  const padGain = ctx.createGain();
  const padFilter = ctx.createBiquadFilter();
  padFilter.type = 'lowpass';
  padFilter.frequency.setValueAtTime(640, startTime);

  padGain.gain.setValueAtTime(0.0001, startTime);
  padGain.gain.linearRampToValueAtTime(volume, startTime + 0.9);
  padGain.gain.setValueAtTime(volume * 0.88, startTime + duration - 0.8);
  padGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  padGain.connect(padFilter);
  padFilter.connect(destination);

  freqs.forEach((f, idx) => {
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(f, startTime);
    osc.detune.setValueAtTime(idx % 2 === 0 ? -4 : 4, startTime);
    osc.connect(padGain);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.08);
  });
}

// Authentic Johannes Brahms — Wiegenlied (Lullaby, Op. 49 No. 4) in F Major (3/4 waltz time)
// Beat unit = 1 quarter note (~0.68s at tender ~88 BPM lullaby pace)
interface LullabyEvent {
  beat: number;
  freq: number;
  durBeats: number;
  vel: number;
  chord?: number[];
  chordBeats?: number;
}

const BRAHMS_LULLABY: LullabyEvent[] = [
  // Pickup into Bar 1 ("Lullaby...")
  { beat: 0.0, freq: 440.0, durBeats: 0.7, vel: 0.14 },  // A4
  { beat: 0.5, freq: 440.0, durBeats: 0.7, vel: 0.15 },  // A4
  // Bar 1 (F Major)
  { beat: 1.0, freq: 523.25, durBeats: 2.6, vel: 0.21, chord: [174.61, 220.0, 261.63], chordBeats: 6.0 }, // C5
  { beat: 3.0, freq: 440.0, durBeats: 0.7, vel: 0.14 },  // A4
  { beat: 3.5, freq: 440.0, durBeats: 0.7, vel: 0.15 },  // A4
  // Bar 2
  { beat: 4.0, freq: 523.25, durBeats: 2.4, vel: 0.21 }, // C5
  { beat: 6.0, freq: 440.0, durBeats: 0.7, vel: 0.14 },  // A4
  { beat: 6.5, freq: 523.25, durBeats: 0.7, vel: 0.16 }, // C5
  // Bar 3 (F -> C7)
  { beat: 7.0, freq: 698.46, durBeats: 1.4, vel: 0.23, chord: [174.61, 261.63, 349.23], chordBeats: 3.0 }, // F5
  { beat: 8.0, freq: 659.25, durBeats: 1.8, vel: 0.2 },  // E5
  { beat: 9.5, freq: 587.33, durBeats: 0.9, vel: 0.17 }, // D5
  // Bar 4 (C7)
  { beat: 10.0, freq: 587.33, durBeats: 1.2, vel: 0.18, chord: [130.81, 196.0, 233.08, 329.63], chordBeats: 6.0 }, // D5
  { beat: 11.0, freq: 523.25, durBeats: 1.4, vel: 0.17 }, // C5
  { beat: 12.0, freq: 392.0, durBeats: 0.7, vel: 0.13 },  // G4
  { beat: 12.5, freq: 440.0, durBeats: 0.7, vel: 0.14 }, // A4
  // Bar 5
  { beat: 13.0, freq: 466.16, durBeats: 1.2, vel: 0.18 }, // Bb4
  { beat: 14.0, freq: 392.0, durBeats: 1.2, vel: 0.16 },  // G4
  { beat: 15.0, freq: 392.0, durBeats: 0.7, vel: 0.13 },  // G4
  { beat: 15.5, freq: 440.0, durBeats: 0.7, vel: 0.14 },  // A4
  // Bar 6 (C7)
  { beat: 16.0, freq: 466.16, durBeats: 2.2, vel: 0.19, chord: [130.81, 196.0, 233.08, 329.63], chordBeats: 6.0 }, // Bb4
  { beat: 18.0, freq: 392.0, durBeats: 0.7, vel: 0.13 },  // G4
  { beat: 18.5, freq: 466.16, durBeats: 0.7, vel: 0.15 }, // Bb4
  // Bar 7
  { beat: 19.0, freq: 659.25, durBeats: 0.8, vel: 0.18 }, // E5
  { beat: 19.5, freq: 587.33, durBeats: 0.8, vel: 0.17 }, // D5
  { beat: 20.0, freq: 523.25, durBeats: 1.3, vel: 0.19 }, // C5
  { beat: 21.0, freq: 659.25, durBeats: 1.2, vel: 0.2 },  // E5
  // Bar 8 (F Major)
  { beat: 22.0, freq: 698.46, durBeats: 2.6, vel: 0.23, chord: [174.61, 220.0, 261.63], chordBeats: 3.0 }, // F5
  { beat: 24.0, freq: 349.23, durBeats: 0.7, vel: 0.14 }, // F4
  { beat: 24.5, freq: 349.23, durBeats: 0.7, vel: 0.15 }, // F4
  // Bar 9 (Bb Major — emotional lift)
  { beat: 25.0, freq: 698.46, durBeats: 2.5, vel: 0.23, chord: [116.54, 174.61, 233.08, 293.66], chordBeats: 3.0 }, // F5
  { beat: 27.0, freq: 587.33, durBeats: 0.8, vel: 0.18 }, // D5
  { beat: 27.5, freq: 466.16, durBeats: 0.8, vel: 0.17 }, // Bb4
  // Bar 10 (F Major)
  { beat: 28.0, freq: 523.25, durBeats: 2.4, vel: 0.2, chord: [174.61, 220.0, 261.63], chordBeats: 3.0 }, // C5
  { beat: 30.0, freq: 440.0, durBeats: 0.8, vel: 0.15 },  // A4
  { beat: 30.5, freq: 349.23, durBeats: 0.8, vel: 0.14 }, // F4
  // Bar 11 (C7)
  { beat: 31.0, freq: 466.16, durBeats: 1.2, vel: 0.18, chord: [130.81, 196.0, 233.08, 329.63], chordBeats: 3.0 }, // Bb4
  { beat: 32.0, freq: 523.25, durBeats: 1.2, vel: 0.19 }, // C5
  { beat: 33.0, freq: 587.33, durBeats: 1.2, vel: 0.18 }, // D5
  // Bar 12 (F Major)
  { beat: 34.0, freq: 523.25, durBeats: 2.4, vel: 0.2, chord: [174.61, 220.0, 261.63], chordBeats: 3.0 }, // C5
  { beat: 36.0, freq: 349.23, durBeats: 0.7, vel: 0.14 }, // F4
  { beat: 36.5, freq: 349.23, durBeats: 0.7, vel: 0.15 }, // F4
  // Bar 13 (Bb Major)
  { beat: 37.0, freq: 698.46, durBeats: 2.5, vel: 0.22, chord: [116.54, 174.61, 233.08, 293.66], chordBeats: 3.0 }, // F5
  { beat: 39.0, freq: 587.33, durBeats: 0.8, vel: 0.18 }, // D5
  { beat: 39.5, freq: 466.16, durBeats: 0.8, vel: 0.17 }, // Bb4
  // Bar 14 (F Major)
  { beat: 40.0, freq: 523.25, durBeats: 2.4, vel: 0.2, chord: [174.61, 220.0, 261.63], chordBeats: 3.0 }, // C5
  { beat: 42.0, freq: 440.0, durBeats: 0.8, vel: 0.15 },  // A4
  { beat: 42.5, freq: 349.23, durBeats: 0.8, vel: 0.14 }, // F4
  // Bar 15 (C7 -> tender resolve)
  { beat: 43.0, freq: 466.16, durBeats: 1.3, vel: 0.17, chord: [130.81, 196.0, 233.08, 329.63], chordBeats: 3.0 }, // Bb4
  { beat: 44.0, freq: 440.0, durBeats: 1.3, vel: 0.16 },  // A4
  { beat: 45.0, freq: 392.0, durBeats: 1.3, vel: 0.15 },  // G4
  // Bar 16 (F Major final rest)
  { beat: 46.0, freq: 349.23, durBeats: 3.6, vel: 0.21, chord: [174.61, 220.0, 261.63, 349.23], chordBeats: 4.5 }, // F4
];

const BEAT_SEC = 0.68;
const TOTAL_BEATS = 51;

function scheduleBrahmsLullaby(ctx: AudioContext, masterGain: GainNode) {
  const now = ctx.currentTime + 0.1;

  BRAHMS_LULLABY.forEach((ev) => {
    const start = now + ev.beat * BEAT_SEC;
    playFeltPianoNote(ctx, masterGain, ev.freq, start, ev.durBeats * BEAT_SEC, ev.vel);

    // Gentle accompaniment arpeggio on bass beat for rocking 3/4 cradle feel
    if (ev.chord && ev.chordBeats) {
      playWarmStringChord(ctx, masterGain, ev.chord, start, ev.chordBeats * BEAT_SEC, 0.08);
      ev.chord.slice(0, 3).forEach((cFreq, idx) => {
        playFeltPianoNote(
          ctx,
          masterGain,
          cFreq,
          start + idx * (BEAT_SEC * 0.98),
          BEAT_SEC * 1.9,
          0.085
        );
      });
    }
  });
}

/**
 * Starts the expressive Brahms' Lullaby (Op. 49, No. 4) arrangement with a 3-second
 * fade-in on the visitor's first tap, click, or keystroke. Never abrupt or startling.
 */
export function startGentleLullaby(): void {
  if (lullabyStarted) return;
  const engine = getAudioEngine();
  if (!engine) return;

  lullabyStarted = true;
  lullabyMasterGain = engine.ctx.createGain();
  lullabyMasterGain.gain.setValueAtTime(0.0001, engine.ctx.currentTime);
  lullabyMasterGain.gain.linearRampToValueAtTime(0.28, engine.ctx.currentTime + 3.0);
  lullabyMasterGain.connect(engine.destination);

  scheduleBrahmsLullaby(engine.ctx, lullabyMasterGain);
  const phraseDurationMs = TOTAL_BEATS * BEAT_SEC * 1000;
  lullabyTimer = window.setInterval(() => {
    if (audioCtx && lullabyMasterGain) {
      scheduleBrahmsLullaby(audioCtx, lullabyMasterGain);
    }
  }, phraseDurationMs);
}

export function stopGentleLullaby(): void {
  if (lullabyTimer !== null) {
    window.clearInterval(lullabyTimer);
    lullabyTimer = null;
  }
  lullabyStarted = false;
}

/**
 * Plays a gentle F-major celesta chime when opening a dedicated letter.
 */
export function playUnwrapChime(): void {
  const engine = getAudioEngine();
  if (!engine) return;

  const now = engine.ctx.currentTime;
  const notes = [523.25, 698.46, 880.0, 1046.5];
  notes.forEach((freq, idx) => {
    playFeltPianoNote(engine.ctx, engine.destination, freq, now + idx * 0.15, 1.8, 0.075);
  });
}

/**
 * Plays a warm brass handbell ring.
 */
export function playBrassBell(): void {
  const engine = getAudioEngine();
  if (!engine) return;

  const now = engine.ctx.currentTime;
  playFeltPianoNote(engine.ctx, engine.destination, 880, now, 1.6, 0.09);
  playFeltPianoNote(engine.ctx, engine.destination, 1318.5, now + 0.04, 1.2, 0.045);
}

/**
 * Plays a soft warm sparkle arpeggio.
 */
export function playWarmSparkle(): void {
  const engine = getAudioEngine();
  if (!engine) return;

  const now = engine.ctx.currentTime;
  const notes = [523.25, 698.46, 880.0, 1396.91];
  notes.forEach((freq, idx) => {
    playFeltPianoNote(engine.ctx, engine.destination, freq, now + idx * 0.09, 1.2, 0.055);
  });
}

let fireplaceActive = false;
let fireplaceMasterGain: GainNode | null = null;
let fireplaceRumbleSrc: AudioBufferSourceNode | null = null;
let fireplaceCrackleTimer: number | null = null;

function createBrownNoiseBuffer(ctx: AudioContext, seconds = 2.5): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * seconds);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  let lastOut = 0;
  for (let i = 0; i < length; i += 1) {
    const white = Math.random() * 2 - 1;
    lastOut = (lastOut + 0.025 * white) / 1.025;
    data[i] = lastOut * 2.8;
  }
  return buffer;
}

function triggerWoodCrackle(ctx: AudioContext, dest: AudioNode) {
  const len = Math.floor(ctx.sampleRate * 0.045);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i += 1) {
    const env = Math.pow(1 - i / len, 3.8);
    data[i] = (Math.random() * 2 - 1) * env;
  }

  const src = ctx.createBufferSource();
  src.buffer = buf;

  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(1600 + Math.random() * 2200, ctx.currentTime);
  bp.Q.setValueAtTime(2.2, ctx.currentTime);

  const g = ctx.createGain();
  const vol = 0.03 + Math.random() * 0.045;
  g.gain.setValueAtTime(vol, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.042);

  src.connect(bp);
  bp.connect(g);
  g.connect(dest);

  src.start();
}

/**
 * Starts soothing ambient fireplace rumble + organic wood crackles.
 */
export function startFireplaceSound(): void {
  if (fireplaceActive) return;
  const engine = getAudioEngine();
  if (!engine) return;

  const { ctx } = engine;
  fireplaceActive = true;

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, ctx.currentTime);
  master.gain.linearRampToValueAtTime(0.24, ctx.currentTime + 0.9);
  master.connect(ctx.destination);
  fireplaceMasterGain = master;

  const rumble = ctx.createBufferSource();
  rumble.buffer = createBrownNoiseBuffer(ctx, 2.5);
  rumble.loop = true;

  const rumbleFilter = ctx.createBiquadFilter();
  rumbleFilter.type = 'lowpass';
  rumbleFilter.frequency.setValueAtTime(280, ctx.currentTime);

  const rumbleGain = ctx.createGain();
  rumbleGain.gain.setValueAtTime(0.28, ctx.currentTime);

  rumble.connect(rumbleFilter);
  rumbleFilter.connect(rumbleGain);
  rumbleGain.connect(master);
  rumble.start();
  fireplaceRumbleSrc = rumble;

  fireplaceCrackleTimer = window.setInterval(() => {
    if (!fireplaceActive || !audioCtx || !fireplaceMasterGain) return;
    if (Math.random() < 0.42) {
      triggerWoodCrackle(audioCtx, fireplaceMasterGain);
    }
  }, 190);
}

/**
 * Smoothly fades out and stops ambient fireplace sound effects.
 */
export function stopFireplaceSound(): void {
  if (!fireplaceActive) return;
  fireplaceActive = false;

  if (fireplaceCrackleTimer !== null) {
    window.clearInterval(fireplaceCrackleTimer);
    fireplaceCrackleTimer = null;
  }

  const master = fireplaceMasterGain;
  const rumble = fireplaceRumbleSrc;
  fireplaceMasterGain = null;
  fireplaceRumbleSrc = null;

  if (audioCtx && master) {
    const now = audioCtx.currentTime;
    try {
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value || 0.2, now);
      master.gain.linearRampToValueAtTime(0.0001, now + 0.35);
    } catch {
      // Ignore audio timing edge cases
    }
    window.setTimeout(() => {
      try {
        rumble?.stop();
        rumble?.disconnect();
        master.disconnect();
      } catch {
        // Already stopped
      }
    }, 380);
  }
}

export interface RevealSoundOptions {
  paperRustle?: boolean;
  warmChime?: boolean;
}

/**
 * Plays a crisp yet gentle wax-seal snap, optionally layered with a soft
 * cotton-paper rustle and warm F-major chime bloom as the letter unveils.
 */
export function playSealSnapAndPaperSlide(options: RevealSoundOptions = {}): void {
  const { paperRustle = true, warmChime = true } = options;
  const engine = getAudioEngine();
  if (!engine) return;

  const { ctx, destination } = engine;
  const now = ctx.currentTime;

  // 1. Crisp brittle-wax snap (short damped click + warm woody micro-pop)
  const snapLen = Math.floor(ctx.sampleRate * 0.032);
  const snapBuf = ctx.createBuffer(1, snapLen, ctx.sampleRate);
  const snapData = snapBuf.getChannelData(0);
  for (let i = 0; i < snapLen; i += 1) {
    const env = Math.pow(1 - i / snapLen, 4.5);
    snapData[i] = (Math.random() * 2 - 1) * env;
  }

  const snapSrc = ctx.createBufferSource();
  snapSrc.buffer = snapBuf;

  const snapBp = ctx.createBiquadFilter();
  snapBp.type = 'bandpass';
  snapBp.frequency.setValueAtTime(1950, now);
  snapBp.Q.setValueAtTime(2.6, now);

  const snapGain = ctx.createGain();
  snapGain.gain.setValueAtTime(0.09, now);
  snapGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);

  snapSrc.connect(snapBp);
  snapBp.connect(snapGain);
  snapGain.connect(ctx.destination);
  snapSrc.start(now);

  // Subtle resonant wax fracture thump
  const popOsc = ctx.createOscillator();
  const popGain = ctx.createGain();
  popOsc.type = 'triangle';
  popOsc.frequency.setValueAtTime(420, now);
  popOsc.frequency.exponentialRampToValueAtTime(140, now + 0.045);
  popGain.gain.setValueAtTime(0.042, now);
  popGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.048);
  popOsc.connect(popGain);
  popGain.connect(ctx.destination);
  popOsc.start(now);
  popOsc.stop(now + 0.055);

  // 2. Optional gentle cotton-paper rustle & slide (dual-stage stationery unfold)
  if (paperRustle) {
    // Dry warm-tone path: same 1650 Hz lowpass character as the bus, but no reverb tail
    const rustleTone = ctx.createBiquadFilter();
    rustleTone.type = 'lowpass';
    rustleTone.frequency.setValueAtTime(1650, now);
    rustleTone.Q.setValueAtTime(0.5, now);
    rustleTone.connect(ctx.destination);

    const rustleStages = [
      { offset: 0.045, dur: 0.24, freqStart: 1200, freqPeak: 2400, freqEnd: 1500, peakGain: 0.18 },
      { offset: 0.16, dur: 0.42, freqStart: 950, freqPeak: 1950, freqEnd: 1150, peakGain: 0.24 },
    ];

    rustleStages.forEach((stage) => {
      const startAt = now + stage.offset;
      const len = Math.floor(ctx.sampleRate * stage.dur);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i += 1) {
        const t = i / len;
        const env = Math.sin(Math.PI * t);
        const white = Math.random() * 2 - 1;
        last = last * 0.46 + white * 0.54;
        data[i] = last * env;
      }

      const src = ctx.createBufferSource();
      src.buffer = buf;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(stage.freqStart, startAt);
      bp.frequency.linearRampToValueAtTime(stage.freqPeak, startAt + stage.dur * 0.48);
      bp.frequency.linearRampToValueAtTime(stage.freqEnd, startAt + stage.dur);
      bp.Q.setValueAtTime(1.15, startAt);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.linearRampToValueAtTime(stage.peakGain, startAt + stage.dur * 0.28);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + stage.dur);

      src.connect(bp);
      bp.connect(gain);
      gain.connect(rustleTone);
      src.start(startAt);
    });
  }

  // 3. Optional warm F-major harmonic chime shimmer as the letter opens
  if (warmChime) {
    const chimeNotes = [523.25, 698.46, 880.0, 1046.5];
    chimeNotes.forEach((freq, idx) => {
      playFeltPianoNote(ctx, destination, freq, now + 0.12 + idx * 0.1, 1.9, 0.062);
    });
  }
}
