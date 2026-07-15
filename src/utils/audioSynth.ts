/**
 * Generative Ambient Piano Synthesizer using Web Audio API
 * Creates a soothing, cinematic background score with lush chords and gentle arpeggios.
 */

class AmbientPianoSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayFeedback: GainNode | null = null;
  private lowpassFilter: BiquadFilterNode | null = null;
  private isPlaying: boolean = false;
  private timerId: any = null;
  private randomNotesTimerId: any = null;
  private currentChordIndex: number = 0;

  // Gentle, warm ambient chord progressions in A minor / C major
  // Frequencies are carefully calculated to sound rich, deep, and peaceful
  private progressions = [
    // 1. Am9 (Peaceful, reflective)
    [110.00, 196.00, 246.94, 261.63, 329.63], // A2, G3, B3, C4, E4
    // 2. Fmaj9 (Slightly warmer, hopeful)
    [87.31, 174.61, 220.00, 261.63, 311.13, 392.00], // F2, F3, A3, C4, D#4, G4
    // 3. Cmaj9 (Calm, accepting, open)
    [130.81, 196.00, 246.94, 293.66, 329.63], // C3, G3, B3, D4, E4
    // 4. Gadd9 / G6 (Soothing resolution)
    [98.00, 146.83, 196.00, 246.94, 293.66, 369.99]  // G2, D3, G3, B3, D4, F#4
  ];

  // Random gentle high notes to play in between chords (representing wind or stars)
  private highNotes = [
    523.25, // C5
    587.33, // D5
    659.25, // E5
    783.99, // G5
    880.00, // A5
    987.77  // B5
  ];

  constructor() {
    // Lazy loaded when user interacts
  }

  public init() {
    if (this.ctx) return;

    try {
      // Create AudioContext (handling cross-browser compatibility)
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioContextClass();

      // Create lowpass filter to make oscillators sound extremely warm and wood-like
      this.lowpassFilter = this.ctx.createBiquadFilter();
      this.lowpassFilter.type = 'lowpass';
      this.lowpassFilter.frequency.setValueAtTime(800, this.ctx.currentTime);
      this.lowpassFilter.Q.setValueAtTime(1.5, this.ctx.currentTime);

      // Create delay node to simulate a huge cathedral or deep space hall reflections
      this.delayNode = this.ctx.createDelay(2.0);
      this.delayNode.delayTime.setValueAtTime(0.65, this.ctx.currentTime); // 650ms delay time

      // Delay feedback gain (so the sound decays beautifully)
      this.delayFeedback = this.ctx.createGain();
      this.delayFeedback.gain.setValueAtTime(0.42, this.ctx.currentTime); // 42% feedback

      // Connect delay loop
      this.delayNode.connect(this.delayFeedback);
      this.delayFeedback.connect(this.delayNode);

      // Master gain node to prevent clipping and manage overall volume safely
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.18, this.ctx.currentTime); // Very soft background level

      // Node connection path:
      // Oscillators -> Filter -> Master Gain -> Destination
      // Oscillators -> Filter -> Delay -> Master Gain -> Destination
      this.lowpassFilter.connect(this.masterGain);
      this.lowpassFilter.connect(this.delayNode);
      this.delayNode.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

    } catch (e) {
      console.error("Failed to initialize Ambient Piano Synth:", e);
    }
  }

  /**
   * Synthesizes a single organic piano note with layered harmonics
   */
  private playPianoNote(frequency: number, startTime: number, duration: number, velocity: number = 1.0) {
    if (!this.ctx || !this.lowpassFilter) return;

    // Sub-oscillator for fundamental depth (warm sine wave)
    const osc1 = this.ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(frequency, startTime);

    // Warm, woody character oscillator
    const osc2 = this.ctx.createOscillator();
    osc2.type = 'sine';
    // Slightly detuned to create a beautiful, live-acoustic chorus effect
    osc2.frequency.setValueAtTime(frequency * 1.003, startTime);

    // Gain node for this specific note
    const noteGain = this.ctx.createGain();
    noteGain.gain.setValueAtTime(0.0, startTime);
    
    // Smooth piano-like envelope: Fast attack, long natural exponential decay
    const attack = 0.08; // 80ms gentle attack
    const decay = duration * 0.85;
    const peakVolume = 0.28 * velocity;
    
    // Attack phase
    noteGain.gain.linearRampToValueAtTime(peakVolume, startTime + attack);
    // Decay and sustain phase
    noteGain.gain.setTargetAtTime(peakVolume * 0.15, startTime + attack, decay);
    
    // Release phase
    noteGain.gain.setValueAtTime(peakVolume * 0.15, startTime + duration);
    noteGain.gain.setTargetAtTime(0.0, startTime + duration, 1.2); // Smooth release tail

    // Connect note to the master filter
    osc1.connect(noteGain);
    osc2.connect(noteGain);
    noteGain.connect(this.lowpassFilter);

    // Start and clean up oscillators
    osc1.start(startTime);
    osc2.start(startTime);

    osc1.stop(startTime + duration + 4.0);
    osc2.stop(startTime + duration + 4.0);
  }

  /**
   * Plays a complete ambient chord with human-like arpeggiation delays
   */
  private playChord(frequencies: number[]) {
    if (!this.ctx) return;
    
    const now = this.ctx.currentTime;
    
    frequencies.forEach((freq, index) => {
      // Arpeggiate chord notes. Lower notes play first, higher notes are delayed.
      // Gives a highly realistic, human, hand-played feel.
      const staggerDelay = index * 0.12 + (Math.random() * 0.06); // ~120ms stagger
      const noteDuration = 4.5 + (Math.random() * 1.5);
      // Lower notes are quieter and warmer, higher notes stand out gently
      const velocity = index === 0 ? 0.7 : 0.8 + (Math.random() * 0.2);
      
      this.playPianoNote(freq, now + staggerDelay, noteDuration, velocity);
    });
  }

  /**
   * Plays a random single high note floating above the chords
   */
  private playRandomGentleMelodyNote() {
    if (!this.ctx || !this.isPlaying) return;
    
    const now = this.ctx.currentTime;
    const randomIndex = Math.floor(Math.random() * this.highNotes.length);
    const freq = this.highNotes[randomIndex];
    
    // Soft, airy single note
    const duration = 3.0 + Math.random() * 2.0;
    const velocity = 0.3 + Math.random() * 0.25; // Quiet, dreamy volume
    
    this.playPianoNote(freq, now, duration, velocity);
  }

  public start() {
    this.init();
    
    if (!this.ctx) return;
    
    // Resume context if suspended (browser security policy)
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    if (this.isPlaying) return;
    this.isPlaying = true;

    // Immediately play first chord
    this.currentChordIndex = 0;
    this.playChord(this.progressions[this.currentChordIndex]);

    // Set up loop for chord progressions (every 8.5 seconds)
    this.timerId = setInterval(() => {
      if (!this.isPlaying) return;
      this.currentChordIndex = (this.currentChordIndex + 1) % this.progressions.length;
      this.playChord(this.progressions[this.currentChordIndex]);
    }, 8500);

    // Set up sparse high melodic notes (every 5-11 seconds randomly)
    const scheduleNextHighNote = () => {
      if (!this.isPlaying) return;
      const delay = 4000 + Math.random() * 7000;
      this.randomNotesTimerId = setTimeout(() => {
        this.playRandomGentleMelodyNote();
        scheduleNextHighNote();
      }, delay);
    };

    scheduleNextHighNote();
  }

  public stop() {
    this.isPlaying = false;
    
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    
    if (this.randomNotesTimerId) {
      clearTimeout(this.randomNotesTimerId);
      this.randomNotesTimerId = null;
    }
  }

  public setVolume(volume: number) {
    if (!this.masterGain || !this.ctx) return;
    // Volume values clamped between 0 and 0.4 for auditory safety
    const clampedVolume = Math.max(0, Math.min(volume, 0.4));
    this.masterGain.gain.setTargetAtTime(clampedVolume, this.ctx.currentTime, 0.1);
  }

  public toggleMute(muted: boolean) {
    if (muted) {
      this.setVolume(0.0);
    } else {
      this.setVolume(0.18);
    }
  }

  public active() {
    return this.isPlaying;
  }
}

export const ambientPiano = new AmbientPianoSynth();
