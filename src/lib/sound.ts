"use client";

let audioCtx: AudioContext | null = null;

export function isSoundMuted(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem("zerise_sound_muted") === "true";
}

export function setSoundMuted(muted: boolean): void {
  if (typeof window === "undefined") return;
  localStorage.setItem("zerise_sound_muted", muted ? "true" : "false");
}

/**
 * Plays an ultra-short (~20ms) subtle tactile click/tick via Web Audio API.
 * Zero external audio files required.
 */
export function playTactileClick(type: "press" | "release" = "press"): void {
  if (typeof window === "undefined" || isSoundMuted()) return;
  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(type === "press" ? 420 : 620, now);
    osc.frequency.exponentialRampToValueAtTime(type === "press" ? 180 : 320, now + 0.018);

    gain.gain.setValueAtTime(0.035, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.02);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.022);
  } catch {
    // Ignore audio errors if blocked by browser autoplay policy
  }
}
