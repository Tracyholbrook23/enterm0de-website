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
