// Quiet synthesized hover/click "blips" via the Web Audio API — no audio
// files. A single AudioContext is created lazily on first call (browsers
// block autoplay before a user gesture, so creating it eagerly would be
// wasted work and can throw in some browsers anyway).
let ctx: AudioContext | null = null;

function ensureAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    try {
      const AudioContextCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioContextCtor) return null;
      ctx = new AudioContextCtor();
    } catch {
      return null;
    }
  }
  return ctx;
}

/** Call from within a real user-gesture handler (click/tap/keydown) to
 * eagerly create + resume the shared AudioContext. Browsers only allow
 * audio to start after a genuine gesture, and that allowance can be lost
 * by the time a `setTimeout` callback fires later — calling this
 * synchronously inside the gesture handler locks in the "unlocked" state
 * up front, so anything scheduled afterward (even via setTimeout) is
 * guaranteed to actually play instead of being silently dropped. */
export function unlockAudio() {
  const audioCtx = ensureAudioContext();
  if (audioCtx?.state === "suspended") audioCtx.resume();
}

/** Play a short sine-wave blip. Frequencies/durations vary per caller so
 * different UI elements (nav links, cards, chips) get a slightly different
 * pitch. Safe to call from anywhere — no-ops on the server or if Web Audio
 * isn't available. */
export function playTone(freq: number, duration = 0.055, volume = 0.04) {
  const audioCtx = ensureAudioContext();
  if (!audioCtx) return;
  if (audioCtx.state === "suspended") audioCtx.resume();

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "sine";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, audioCtx.currentTime);
  gain.gain.linearRampToValueAtTime(volume, audioCtx.currentTime + 0.006);
  gain.gain.exponentialRampToValueAtTime(
    0.0001,
    audioCtx.currentTime + duration,
  );
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration + 0.02);
}

// Cached white-noise buffer reused by every lightning strike, rather than
// generating a fresh one per call.
let noiseBuffer: AudioBuffer | null = null;

function getNoiseBuffer(audioCtx: AudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === audioCtx.sampleRate) {
    return noiseBuffer;
  }
  const duration = 1.6;
  const length = Math.floor(audioCtx.sampleRate * duration);
  const buffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBuffer = buffer;
  return buffer;
}

/** Synthesized "lightning strike" — three layered parts, built from white
 * noise + filters + a pitched oscillator (no audio file, same approach as
 * playTone):
 *   1. Snap — a near-instant, bright, broadband crack (the strike itself).
 *   2. Boom — a low pitched thump right behind it, sweeping downward, for
 *      the percussive "hit" a single noise burst can't give on its own.
 *   3. Rumble — a rolling, uneven low-frequency tail (irregular gain
 *      envelope, not a smooth decay) mimicking thunder rolling away.
 * `intensity` (0–1) scales how loud/bright a given strike is, so a sequence
 * of calls can taper off like the intro's power-on-flicker keyframes do.
 * Subject to the same browser autoplay rules as any Web Audio call —
 * silent until the page has had a user gesture. */
export function playLightningStrike(intensity = 1) {
  const audioCtx = ensureAudioContext();
  if (!audioCtx) return;
  if (audioCtx.state === "suspended") audioCtx.resume();

  const now = audioCtx.currentTime;
  const buffer = getNoiseBuffer(audioCtx);

  // 1. Snap — near-instant, bright, broadband crack.
  const snapSource = audioCtx.createBufferSource();
  snapSource.buffer = buffer;
  const snapFilter = audioCtx.createBiquadFilter();
  snapFilter.type = "highpass";
  snapFilter.frequency.value = 1400;
  const snapGain = audioCtx.createGain();
  const snapPeak = 0.8 * intensity;
  snapGain.gain.setValueAtTime(0, now);
  snapGain.gain.linearRampToValueAtTime(snapPeak, now + 0.002);
  snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
  snapSource.connect(snapFilter);
  snapFilter.connect(snapGain);
  snapGain.connect(audioCtx.destination);
  snapSource.start(now);
  snapSource.stop(now + 0.08);

  // 2. Boom — low pitched thump landing right behind the snap.
  const boom = audioCtx.createOscillator();
  boom.type = "triangle";
  boom.frequency.setValueAtTime(190, now + 0.008);
  boom.frequency.exponentialRampToValueAtTime(40, now + 0.24);
  const boomGain = audioCtx.createGain();
  const boomPeak = 0.6 * intensity;
  boomGain.gain.setValueAtTime(0, now + 0.008);
  boomGain.gain.linearRampToValueAtTime(boomPeak, now + 0.03);
  boomGain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
  boom.connect(boomGain);
  boomGain.connect(audioCtx.destination);
  boom.start(now + 0.008);
  boom.stop(now + 0.55);

  // 3. Rumble — rolling low thunder trailing behind, uneven decay rather
  // than one smooth fade, so it reads as "rolling" instead of a ring-out.
  const rumbleSource = audioCtx.createBufferSource();
  rumbleSource.buffer = buffer;
  rumbleSource.loop = true;
  const rumbleFilter = audioCtx.createBiquadFilter();
  rumbleFilter.type = "lowpass";
  rumbleFilter.frequency.value = 110;
  const rumbleGain = audioCtx.createGain();
  const rumblePeak = 0.4 * intensity;
  const rt = now + 0.04;
  rumbleGain.gain.setValueAtTime(0, rt);
  rumbleGain.gain.linearRampToValueAtTime(rumblePeak, rt + 0.09);
  rumbleGain.gain.linearRampToValueAtTime(rumblePeak * 0.5, rt + 0.35);
  rumbleGain.gain.linearRampToValueAtTime(rumblePeak * 0.7, rt + 0.6);
  rumbleGain.gain.linearRampToValueAtTime(rumblePeak * 0.3, rt + 0.95);
  rumbleGain.gain.exponentialRampToValueAtTime(0.001, rt + 1.5);
  rumbleSource.connect(rumbleFilter);
  rumbleFilter.connect(rumbleGain);
  rumbleGain.connect(audioCtx.destination);
  rumbleSource.start(rt);
  rumbleSource.stop(rt + 1.6);
}
