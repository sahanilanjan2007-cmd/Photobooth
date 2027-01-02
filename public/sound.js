/**
 * SoundEngine — Mobile-safe Countdown Voice ("20, 19, 18..."),
 * Web Audio API tick/beep tones, and realistic shutter sound.
 */
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.mode = 'voice-beep'; // 'voice-beep' | 'beep' | 'mute'
    this.audioUnlocked = false;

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
        const prime = new SpeechSynthesisUtterance('');
        prime.volume = 0;
        window.speechSynthesis.speak(prime);
      } catch {
        // Ignore
      }
    }
  }

  setMode(mode) {
    this.mode = mode;
    if (mode === 'mute' && 'speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch {}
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
    return this.ctx;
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
      if (isFirstNumber || synth.pending) {
        synth.cancel();
      }
      if (synth.paused) {
        synth.resume();
      }

      const utter = new SpeechSynthesisUtterance(String(num));
      utter.lang = 'en-US';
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

    if (secondsLeft <= 3) {
      this.playTone(980, 0.11, 'triangle', 0.24);
    } else {
      this.playTone(620, 0.06, 'sine', 0.12);
    }

    const isFirst = secondsLeft === totalDuration;
    this.speakNumber(secondsLeft, isFirst);
  }

  stopCountdownSpeech() {
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
  }

  playShutter() {
    if (this.mode === 'mute') return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }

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
