/**
 * Romantic Audio Engine:
 * - Synthesizes a soothing, warm Hindi/Urdu romantic chord & acoustic melody progression
 * - Supports user-uploaded custom MP3/WAV/AAC audio files with full playback, seeking, volume
 * - Provides live waveform frequency visualizer data for the animated audio visualizer
 * - Emits tactile sound effects (wax seal breaking, chime, card flip, heart click)
 */

class RomanticAudioEngine {
  private ctx: AudioContext | null = null;
  private isSynthesizing = false;
  private customAudio: HTMLAudioElement | null = null;
  private isCustomPlaying = false;
  private synthInterval: number | null = null;
  private step = 0;
  private volume = 0.7;
  private analyser: AnalyserNode | null = null;
  private gainNode: GainNode | null = null;
  private listeners: Set<() => void> = new Set();
  public songTitle = "Tum Se Hi";
  public artist = "Mohit Chauhan · Jab We Met";
  public customAudioUrl: string | null = null;
  public currentTime = 0;
  public duration = 323; // 5:23 (Tum Se Hi length)

  private timeTracker: number | null = null;

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.gainNode.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public subscribe(cb: () => void) {
    this.listeners.add(cb);
    return () => {
      this.listeners.delete(cb);
    };
  }

  private notify() {
    this.listeners.forEach(cb => cb());
  }

  public get isPlaying(): boolean {
    return this.isSynthesizing || this.isCustomPlaying;
  }

  public getVolume(): number {
    return this.volume;
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.gainNode && this.ctx) {
      this.gainNode.gain.setValueAtTime(this.volume, this.ctx.currentTime);
    }
    if (this.customAudio) {
      this.customAudio.volume = this.volume;
    }
    this.notify();
  }

  // Play or pause
  public togglePlay() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  public play() {
    this.initContext();

    if (this.customAudioUrl && this.customAudio) {
      this.customAudio.play().then(() => {
        this.isCustomPlaying = true;
        this.startTimeTracker();
        this.notify();
      }).catch(err => {
        console.warn("Audio autoplay blocked or failed, fallback to synth:", err);
        this.startSynth();
      });
      return;
    }

    this.startSynth();
  }

  public pause() {
    if (this.synthInterval) {
      clearInterval(this.synthInterval);
      this.synthInterval = null;
    }
    this.isSynthesizing = false;

    if (this.customAudio) {
      this.customAudio.pause();
      this.isCustomPlaying = false;
    }

    if (this.timeTracker) {
      clearInterval(this.timeTracker);
      this.timeTracker = null;
    }

    this.notify();
  }

  public seek(seconds: number) {
    this.currentTime = Math.max(0, Math.min(this.duration, seconds));
    if (this.customAudio) {
      this.customAudio.currentTime = this.currentTime;
    }
    this.notify();
  }

  public loadCustomFile(file: File) {
    const url = URL.createObjectURL(file);
    this.customAudioUrl = url;
    this.songTitle = file.name.replace(/\.[^/.]+$/, "");
    this.artist = "Custom Upload for Miann g ♡";

    if (this.customAudio) {
      this.customAudio.pause();
    }

    this.customAudio = new Audio(url);
    this.customAudio.volume = this.volume;
    this.customAudio.onloadedmetadata = () => {
      if (this.customAudio) {
        this.duration = Math.floor(this.customAudio.duration);
        this.notify();
      }
    };
    this.customAudio.onended = () => {
      this.isCustomPlaying = false;
      this.currentTime = 0;
      this.notify();
    };

    // Auto-connect custom audio to analyser if context exists
    try {
      this.initContext();
      if (this.ctx && this.gainNode) {
        const source = this.ctx.createMediaElementSource(this.customAudio);
        source.connect(this.gainNode);
      }
    } catch {
      // already connected or not supported
    }

    this.play();
  }

  private startTimeTracker() {
    if (this.timeTracker) clearInterval(this.timeTracker);
    this.timeTracker = window.setInterval(() => {
      if (this.customAudio && this.isCustomPlaying) {
        this.currentTime = Math.floor(this.customAudio.currentTime);
      } else if (this.isSynthesizing) {
        this.currentTime = (this.currentTime + 1) % this.duration;
      }
      this.notify();
    }, 1000);
  }

  /**
   * Warm romantic acoustic / piano / strings synthesizer chords & melodies
   * Chord progression: D - A - Bm - G (classic romantic Bollywood/Urdu ballad structure)
   */
  private startSynth() {
    if (this.isSynthesizing) return;
    this.isSynthesizing = true;
    this.startTimeTracker();
    this.notify();

    const scale = [
      // D major / B minor romantic pentatonic & diatonic notes
      { chord: [146.83, 220.00, 293.66, 369.99], melody: [587.33, 739.99, 880.00, 739.99] }, // D chord (D3, A3, D4, F#4)
      { chord: [110.00, 220.00, 277.18, 329.63], melody: [659.25, 554.37, 659.25, 880.00] }, // A chord (A2, A3, C#4, E4)
      { chord: [123.47, 185.00, 246.94, 293.66], melody: [739.99, 880.00, 987.77, 739.99] }, // Bm chord (B2, F#3, B3, D4)
      { chord: [98.00, 196.00, 246.94, 293.66], melody: [587.33, 493.88, 587.33, 659.25] }  // G chord (G2, G3, B3, D4)
    ];

    // Trigger step immediately
    this.playProgressionStep(scale);

    this.synthInterval = window.setInterval(() => {
      this.playProgressionStep(scale);
    }, 1800); // 1.8s per beat/chord step
  }

  private playProgressionStep(scale: Array<{ chord: number[], melody: number[] }>) {
    if (!this.ctx || !this.gainNode || !this.isSynthesizing) return;
    const now = this.ctx.currentTime;
    const pattern = scale[this.step % scale.length];
    this.step++;

    // 1. Warm pad / string chords
    pattern.chord.forEach((freq, idx) => {
      if (!this.ctx || !this.gainNode) return;
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();

      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      // Soft swell and gentle decay
      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.linearRampToValueAtTime(0.06, now + 0.4);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

      osc.connect(noteGain);
      noteGain.connect(this.gainNode);

      osc.start(now);
      osc.stop(now + 2.5);
    });

    // 2. Sweet romantic melody notes (arpeggiated bells / acoustic pluck)
    pattern.melody.forEach((freq, i) => {
      if (!this.ctx || !this.gainNode) return;
      const delay = i * 0.42;
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + delay);

      noteGain.gain.setValueAtTime(0.0001, now + delay);
      noteGain.gain.linearRampToValueAtTime(0.08, now + delay + 0.05);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + delay + 1.2);

      osc.connect(noteGain);
      noteGain.connect(this.gainNode);

      osc.start(now + delay);
      osc.stop(now + delay + 1.3);
    });
  }

  // Sound effects
  public playWaxSealCrack() {
    this.initContext();
    if (!this.ctx || !this.gainNode) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(90, now + 0.18);

    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  public playChime() {
    this.initContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [880, 1174.66, 1318.51].forEach((f, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.08);
      g.gain.setValueAtTime(0.001, now + idx * 0.08);
      g.gain.linearRampToValueAtTime(0.08, now + idx * 0.08 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.8);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.85);
    });
  }

  public playCardFlip() {
    this.initContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(450, now);
    osc.frequency.exponentialRampToValueAtTime(150, now + 0.12);
    g.gain.setValueAtTime(0.09, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  // Get visualizer frequency data array
  public getVisualizerData(): Uint8Array {
    if (!this.analyser) {
      return new Uint8Array(16).fill(0);
    }
    const data = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(data);
    return data;
  }
}

export const romanticAudio = new RomanticAudioEngine();
