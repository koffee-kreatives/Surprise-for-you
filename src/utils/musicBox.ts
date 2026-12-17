// Gentle Web Audio API music-box / celesta "Happy Birthday" melody player.
// Never autoplays; starts only on explicit user interaction.

interface NoteEvent {
  freq: number;
  beats: number;
}

// Frequencies in Hz (C major, sweet music-box register)
const NOTES: Record<string, number> = {
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
};

const MELODY: NoteEvent[] = [
  // "Happy birthday to you"
  { freq: NOTES.G4, beats: 0.75 },
  { freq: NOTES.G4, beats: 0.25 },
  { freq: NOTES.A4, beats: 1 },
  { freq: NOTES.G4, beats: 1 },
  { freq: NOTES.C5, beats: 1 },
  { freq: NOTES.B4, beats: 2 },
  // "Happy birthday to you"
  { freq: NOTES.G4, beats: 0.75 },
  { freq: NOTES.G4, beats: 0.25 },
  { freq: NOTES.A4, beats: 1 },
  { freq: NOTES.G4, beats: 1 },
  { freq: NOTES.D5, beats: 1 },
  { freq: NOTES.C5, beats: 2 },
  // "Happy birthday dear friend"
  { freq: NOTES.G4, beats: 0.75 },
  { freq: NOTES.G4, beats: 0.25 },
  { freq: NOTES.G5, beats: 1 },
  { freq: NOTES.E5, beats: 1 },
  { freq: NOTES.C5, beats: 1 },
  { freq: NOTES.B4, beats: 1 },
  { freq: NOTES.A4, beats: 2 },
  // "Happy birthday to you"
  { freq: NOTES.F5, beats: 0.75 },
  { freq: NOTES.F5, beats: 0.25 },
  { freq: NOTES.E5, beats: 1 },
  { freq: NOTES.C5, beats: 1 },
  { freq: NOTES.D5, beats: 1 },
  { freq: NOTES.C5, beats: 2.5 },
];

class MusicBoxPlayer {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private timerId: number | null = null;
  private stepIndex = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playChime(freq: number, durationSec: number): void {
    const ctx = this.ctx;
    if (!ctx) return;

    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(0.11, now + 0.015);
    master.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.45, durationSec * 1.1));
    master.connect(ctx.destination);

    // Warm sine fundamental
    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);
    osc1.connect(master);

    // Soft octave sparkle overtone
    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.2, now);
    overtoneGain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    overtoneGain.connect(master);

    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now);
    osc2.connect(overtoneGain);

    osc1.start(now);
    osc2.start(now);
    const stopAt = now + Math.max(0.5, durationSec * 1.15);
    osc1.stop(stopAt);
    osc2.stop(stopAt);
  }

  private scheduleNext(): void {
    if (!this.isPlaying) return;
    const note = MELODY[this.stepIndex];
    const beatMs = 430;
    const noteMs = note.beats * beatMs;

    this.playChime(note.freq, noteMs / 1000);
    this.stepIndex = (this.stepIndex + 1) % MELODY.length;

    const pauseMs = this.stepIndex === 0 ? 750 : 0;
    this.timerId = window.setTimeout(() => {
      this.scheduleNext();
    }, noteMs + pauseMs);
  }

  public start(): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (this.isPlaying) return true;
    this.isPlaying = true;
    this.scheduleNext();
    return true;
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }
}

export const musicBox = new MusicBoxPlayer();
