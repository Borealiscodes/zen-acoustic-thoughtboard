export const SAFETY_HZ = 680;
export const MIN_HZ = 110;

export const NAVARASA_THREADS = Object.freeze([
  { id: "shringara", name: "Śṛṅgāra (Attraction)",   hz: 261.63, wave: "sine",     tint: "#f9a8d4", boundary: "Ontological",   timbre: "Felt Piano" },
  { id: "hasya",     name: "Hāsya (Levity)",          hz: 293.66, wave: "triangle", tint: "#fef08a", boundary: "Pedagogical",   timbre: "Kalimba" },
  { id: "raudra",    name: "Raudra (Intensity)",      hz: 329.63, wave: "triangle", tint: "#fca5a5", boundary: "Epistemic",     timbre: "Muted Marimba" },
  { id: "karuna",    name: "Karuṇa (Tenderness)",     hz: 392.00, wave: "sine",     tint: "#93c5fd", boundary: "Ethical",       timbre: "Bowed Cello" },
  { id: "bibhatsa",  name: "Bībhatsa (Discernment)",  hz: 440.00, wave: "sine",     tint: "#86efac", boundary: "Mathematical",  timbre: "Plucked Harp" },
  { id: "bhaya",     name: "Bhaya (Vigilance)",       hz: 523.25, wave: "sine",     tint: "#c4b5fd", boundary: "Computational", timbre: "Soft Sine Pad" },
  { id: "vira",      name: "Vīra (Resolve)",          hz: 587.33, wave: "triangle", tint: "#fcd34d", boundary: "Computational", timbre: "Acoustic Oud" },
  { id: "adbhuta",   name: "Adbhuta (Curiosity)",     hz: 659.25, wave: "sine",     tint: "#bae6fd", boundary: "Pedagogical",   timbre: "Alto Flute" },
  { id: "shanta",    name: "Śānta (Stillness)",       hz: 783.99, wave: "sine",     tint: "#f8fafc", boundary: "Zen",           timbre: "Harmonic Bell" }
]);

export function clampSafeHz(hz) {
  const n = Number(hz);
  if (!Number.isFinite(n) || n < MIN_HZ) return MIN_HZ;
  return n > SAFETY_HZ ? SAFETY_HZ : n;
}

export class BoardAudioRouter {
  constructor() {
    this.muted = true;
    this.mode = "synth";
    this.ctx = null;
  }

  toggleMute() {
    this.muted = !this.muted;
    if (!this.muted && !this.ctx && typeof window !== "undefined") {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    return this.muted;
  }

  setMode(mode) { this.mode = mode === "wav" ? "wav" : "synth"; }

  async triggerRasa(rasaId) {
    if (this.muted) return { played: false, reason: "muted" };
    const thread = NAVARASA_THREADS.find((r) => r.id === rasaId) || NAVARASA_THREADS[8];
    const safeHz = clampSafeHz(thread.hz);

    if (this.mode === "wav" && typeof Audio !== "undefined") {
      try {
        const audio = new Audio(`./audio/stems/${thread.id}.wav`);
        await audio.play();
        return { played: true, backend: "wav", id: thread.id, hz: safeHz };
      } catch {}
    }

    if (!this.ctx) return { played: false, reason: "no-audio-context" };
    if (this.ctx.state === "suspended") await this.ctx.resume();

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(SAFETY_HZ, now);
    osc.type = thread.wave;
    osc.frequency.setValueAtTime(safeHz, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.07, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);

    osc.connect(filter); filter.connect(gain); gain.connect(this.ctx.destination);
    osc.start(now); osc.stop(now + 1.15);
    return { played: true, backend: "synth", id: thread.id, hz: safeHz };
  }
}
