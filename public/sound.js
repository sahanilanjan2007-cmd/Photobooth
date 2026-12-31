/**
 * SoundEngine — Mobile-safe Countdown Voice + Web Audio Beep + Shutter
 * + Soft Ambient Dreamy Music-Box Melody (auto-ducks during countdown/voice).
 */
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.mode = 'voice-beep'; // 'voice-beep' | 'beep' | 'mute'
    this.musicEnabled = true;
    this.musicGain = null;
    this.musicTimer = null;
    this.musicStep = 0;
    this.isDucked = false;
    this.audioUnlocked = false;

    // Gentle dreamy music-box chord progression (Cmaj7 -> Am7 -> Fmaj7 -> G6)
    this.melodyNotes = [
      261.63, 329.63, 392.00, 493.88, 523.25, 493.88, 392.00, 329.63,
      220.00, 261.63, 329.63, 392.00, 440.00, 392.00, 329.63, 261.63,
      174.61, 220.00, 261.63, 329.63, 349.23, 329.63, 261.63, 220.00,
      196.00, 246.94, 293.66, 329.63, 392.00, 329.63, 293.66, 246.94
    ];

    // Unlock audio & TTS on first user interaction (critical for mobile Safari/Chrome)
    const unlock = () => {
      this.unlockAll();
    };
    window.addEventListener('pointerdown', unlock, { once: true, passive: true });
    window.addEventListener('touchstart', unlock, { once: true, passive: true });
    window.addEventListener('click', unlock, { once: true, passive: true });
  }

  unlockAll() {
    if (this.audioUnlocked) return;
    this.audioUnlocked = true;
    this.ensureContext();
    if ('speechSynthesis' in window) {
      try {
        // Silent prime utterance unlocks mobile TTS engine so countdown starts from the very first number
        const prime = new SpeechSynthesisUtterance('');
        prime.volume = 0;
        window.speechSynthesis.speak(prime);
      } catch {
        // Ignore
      }
    }
    if (this.musicEnabled) {
      this.startMelody();
    }
  }

  setMode(mode) {
    this.mode = mode;
    if (mode === 'mute' && 'speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
  }

  setMusicEnabled(enabled) {
    this.musicEnabled = Boolean(enabled);
    if (this.musicEnabled) {
      this.ensureContext();
      this.startMelody();
    } else {
      this.stopMelody();
    }
  }

  setDucked(ducked) {
    this.isDucked = Boolean(ducked);
    if (this.musicGain && this.ctx) {
      const target = this.isDucked ? 0.012 : 0.042;
      this.musicGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.25);
    }
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.ctx && !this.musicGain) {
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = this.isDucked ? 0.012 : 0.042;
      this.musicGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  startMelody() {
    if (!this.musicEnabled || this.musicTimer) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    // Warm low-pass filter for a velvety lo-fi Rhodes / music-box lounge vibe
    const warmth = ctx.createBiquadFilter();
    warmth.type = 'lowpass';
    warmth.frequency.value = 1150;
    warmth.Q.value = 0.7;
    warmth.connect(this.musicGain);

    // Dreamy Pinterest aesthetic lo-fi chord progression: Fmaj7 -> Em7 -> Dm7 -> Cmaj7
    const chords = [
      [174.61, 220.00, 261.63, 329.63], // Fmaj7
      [164.81, 196.00, 246.94, 293.66], // Em7
      [146.83, 174.61, 220.00, 261.63], // Dm7
      [130.81, 164.81, 196.00, 246.94]  // Cmaj7
    ];
    // Delicate sparkling bell melody notes over each chord
    const lead = [
      523.25, 659.25, 587.33, 440.00,
      493.88, 587.33, 523.25, 392.00,
      440.00, 523.25, 493.88, 349.23,
      392.00, 493.88, 523.25, 659.25
    ];

    const playPadChord = (notes, now) => {
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        // Blend soft triangle & sine for warm Rhodes feel
        osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, now);
        osc.detune.setValueAtTime((idx - 1.5) * 4, now);

        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.22, now + 0.35);
        g.gain.exponentialRampToValueAtTime(0.08, now + 2.2);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);

        osc.connect(g);
        g.connect(warmth);
        osc.start(now);
        osc.stop(now + 3.5);
      });
    };

    const playSparkleNote = (freq, now) => {
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      overtone.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      overtone.frequency.setValueAtTime(freq * 2, now);

      const og = ctx.createGain();
      og.gain.value = 0.14;

      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.32, now + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);

      osc.connect(g);
      overtone.connect(og);
      og.connect(g);
      g.connect(warmth);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + 1.65);
      overtone.stop(now + 1.65);
    };

    const tick = () => {
      if (!this.musicEnabled || !this.ctx || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;
      if (this.musicStep % 4 === 0) {
        const chordIdx = Math.floor(this.musicStep / 4) % chords.length;
        playPadChord(chords[chordIdx], now);
      }
      const noteFreq = lead[this.musicStep % lead.length];
      playSparkleNote(noteFreq, now);
      this.musicStep += 1;
    };

    tick();
    this.musicTimer = setInterval(tick, 780);
  }

  stopMelody() {
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  playTone(freq = 660, duration = 0.08, type = 'sine', volume = 0.16) {
    if (this.mode === 'mute') return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  speakNumber(num, isFirstNumber = false) {
    if (this.mode !== 'voice-beep') return;
    if (!('speechSynthesis' in window)) return;

    try {
      const synth = window.speechSynthesis;
      // Mobile fix: only cancel on the VERY first number or if TTS queue fell behind.
      // Calling cancel() every single second on Android Chrome/iOS Safari drops numbers mid-countdown!
      if (isFirstNumber || synth.pending) {
        synth.cancel();
      }
      if (synth.paused) {
        synth.resume();
      }

      const utter = new SpeechSynthesisUtterance(String(num));
      utter.lang = 'en-US';
      // Slightly faster rate so multi-syllable numbers ("seventeen", "eighteen") finish cleanly in <1s
      utter.rate = num >= 10 ? 1.32 : 1.18;
      utter.pitch = num <= 3 ? 1.14 : 1.0;
      utter.volume = 1.0;
      synth.speak(utter);
    } catch {
      // Beep still keeps exact rhythm if TTS fails
    }
  }

  announceSecond(secondsLeft, totalDuration = 20) {
    if (this.mode === 'mute') return;

    // Guaranteed crisp heartbeat beep every single second
    if (secondsLeft <= 3) {
      this.playTone(980, 0.11, 'triangle', 0.24);
    } else {
      this.playTone(620, 0.06, 'sine', 0.12);
    }

    const isFirst = secondsLeft === totalDuration;
    this.speakNumber(secondsLeft, isFirst);
  }

  stopCountdownSpeech() {
    this.setDucked(false);
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
  }

  playShutter() {
    this.setDucked(false);
    if (this.mode === 'mute') return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }

    // Crisp mechanical shutter click
    const now = ctx.currentTime;
    const bufferSize = ctx.sampleRate * 0.12;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.22));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1800, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.45, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);

    this.playTone(1320, 0.08, 'sine', 0.14);
  }
}

window.soundEngine = new SoundEngine();
