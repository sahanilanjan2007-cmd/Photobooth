/**
 * HandsFreeController — Open-Palm Gesture Detection (MediaPipe Hands)
 * + Mobile-hardened Voice Command Assistant (Web Speech API).
 */
class HandsFreeController {
  constructor({ videoEl, canStartFn, onPalmStart, onVoiceCommand, onStatus }) {
    this.videoEl = videoEl;
    this.canStartFn = canStartFn;
    this.onPalmStart = onPalmStart;
    this.onVoiceCommand = onVoiceCommand;
    this.onStatus = onStatus || (() => {});

    this.palmEnabled = true;
    this.voiceEnabled = true;

    this.hands = null;
    this.handsReady = false;
    this.palmHoldStart = 0;
    this.lastPalmCheck = 0;
    this.palmCooldownUntil = 0;
    this.isSendingFrame = false;

    this.recognition = null;
    this.voiceSupported = Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
    this.isRecognizing = false;
    this.restartTimer = null;
    this.lastVoiceActionAt = 0;
    this.micDenied = false;

    this.initMediaPipe();
    this.initVoiceAssistant();
    this.loopPalmCheck = this.loopPalmCheck.bind(this);
    requestAnimationFrame(this.loopPalmCheck);
  }

  initMediaPipe() {
    if (typeof window.Hands !== 'function') {
      this.onStatus('palm', 'offline');
      return;
    }

    try {
      this.hands = new window.Hands({
        locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
      });
      this.hands.setOptions({
        maxNumHands: 2,
        modelComplexity: 0,
        minDetectionConfidence: 0.65,
        minTrackingConfidence: 0.6
      });
      this.hands.onResults((results) => this.handleHandResults(results));
      this.handsReady = true;
      this.onStatus('palm', this.palmEnabled ? 'ready' : 'off');
    } catch {
      this.onStatus('palm', 'offline');
    }
  }

  isOpenRaisedPalm(landmarks) {
    if (!landmarks || landmarks.length < 21) return false;
    const wrist = landmarks[0];
    const middleMcp = landmarks[9];

    if (wrist.y <= middleMcp.y + 0.03) return false;

    let extendedCount = 0;
    const pairs = [
      [8, 6],
      [12, 10],
      [16, 14],
      [20, 18]
    ];
    for (const [tipIdx, pipIdx] of pairs) {
      if (landmarks[tipIdx].y < landmarks[pipIdx].y - 0.015) {
        extendedCount += 1;
      }
    }

    return extendedCount >= 4;
  }

  handleHandResults(results) {
    const now = performance.now();
    if (!this.palmEnabled || !this.canStartFn() || now < this.palmCooldownUntil) {
      this.palmHoldStart = 0;
      return;
    }

    const multi = results && results.multiHandLandmarks ? results.multiHandLandmarks : [];
    const hasPalm = multi.some((lm) => this.isOpenRaisedPalm(lm));

    if (hasPalm) {
      if (!this.palmHoldStart) {
        this.palmHoldStart = now;
        this.onStatus('palm', 'detecting');
      } else if (now - this.palmHoldStart >= 450) {
        this.palmHoldStart = 0;
        this.palmCooldownUntil = now + 2600;
        this.onStatus('palm', 'triggered');
        this.onPalmStart();
      }
    } else {
      if (this.palmHoldStart) {
        this.onStatus('palm', 'ready');
      }
      this.palmHoldStart = 0;
    }
  }

  async loopPalmCheck(now) {
    requestAnimationFrame(this.loopPalmCheck);

    if (!this.palmEnabled || !this.handsReady || this.isSendingFrame) return;
    if (!this.canStartFn() || now < this.palmCooldownUntil) return;
    if (now - this.lastPalmCheck < 120) return;
    if (!this.videoEl || this.videoEl.readyState < 2 || !this.videoEl.videoWidth) return;

    this.lastPalmCheck = now;
    this.isSendingFrame = true;
    try {
      await this.hands.send({ image: this.videoEl });
    } catch {
      // Ignore transient frame errors
    } finally {
      this.isSendingFrame = false;
    }
  }

  setPalmEnabled(enabled) {
    this.palmEnabled = Boolean(enabled);
    this.palmHoldStart = 0;
    this.onStatus('palm', this.palmEnabled ? (this.handsReady ? 'ready' : 'offline') : 'off');
  }

  initVoiceAssistant() {
    if (!this.voiceSupported) {
      this.onStatus('voice', 'unsupported');
      return;
    }

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    this.recognition = new SpeechRec();
    this.recognition.continuous = true;
    this.recognition.interimResults = true;
    this.recognition.maxAlternatives = 2;
    this.recognition.lang = 'en-US';

    this.recognition.onstart = () => {
      this.isRecognizing = true;
      this.onStatus('voice', 'listening');
    };

    this.recognition.onresult = (event) => {
      if (!this.voiceEnabled) return;
      const now = performance.now();
      if (now - this.lastVoiceActionAt < 1100) return;

      // Scan latest result alternatives for crisp mobile matching
      const latest = event.results[event.results.length - 1];
      if (!latest) return;

      let transcript = '';
      for (let i = 0; i < latest.length; i++) {
        transcript += ` ${latest[i].transcript || ''}`;
      }
      transcript = transcript.toLowerCase().trim();
      if (!transcript) return;

      let cmd = null;
      if (/\b(stop|pause|hold)\b/.test(transcript)) cmd = 'stop';
      else if (/\b(cancel|abort)\b/.test(transcript)) cmd = 'cancel';
      else if (/\b(retake|again|redo|repeat)\b/.test(transcript)) cmd = 'retake';
      else if (/\b(next|continue|accept|okay|ok|done)\b/.test(transcript)) cmd = 'next';
      else if (/\b(snap|capture|click)\b/.test(transcript)) cmd = 'snap';
      else if (/\b(start|cheese|shoot|ready|go)\b/.test(transcript)) cmd = 'start';

      if (cmd) {
        this.lastVoiceActionAt = now;
        this.onStatus('voice', `heard:${cmd}`);
        this.onVoiceCommand(cmd);
      }
    };

    this.recognition.onerror = (event) => {
      const err = event && event.error;
      if (err === 'not-allowed' || err === 'service-not-allowed') {
        this.micDenied = true;
        this.voiceEnabled = false;
        this.isRecognizing = false;
        this.onStatus('voice', 'denied');
      } else if (err === 'no-speech' || err === 'aborted' || err === 'network' || err === 'audio-capture') {
        // Transient mobile errors — allow clean auto-restart in onend
        this.isRecognizing = false;
      }
    };

    this.recognition.onend = () => {
      this.isRecognizing = false;
      if (this.voiceEnabled && !this.micDenied) {
        this.scheduleRestart(280);
      }
    };
  }

  scheduleRestart(delayMs = 280) {
    clearTimeout(this.restartTimer);
    this.restartTimer = setTimeout(() => {
      this.startVoice();
    }, delayMs);
  }

  ensureListening() {
    if (this.voiceEnabled && !this.micDenied && !this.isRecognizing) {
      this.startVoice();
    }
  }

  startVoice() {
    if (!this.recognition || this.micDenied || this.isRecognizing || !this.voiceEnabled) return;
    try {
      this.recognition.start();
    } catch {
      // Mobile browsers sometimes throw InvalidStateError if still winding down — retry once shortly
      this.scheduleRestart(500);
    }
  }

  setVoiceEnabled(enabled) {
    this.voiceEnabled = Boolean(enabled);
    clearTimeout(this.restartTimer);
    if (!this.voiceSupported) {
      this.onStatus('voice', 'unsupported');
      return;
    }
    if (this.voiceEnabled) {
      this.micDenied = false;
      this.startVoice();
    } else {
      try {
        this.recognition.stop();
      } catch {
        // Ignore
      }
      this.isRecognizing = false;
      this.onStatus('voice', 'off');
    }
  }
}

window.HandsFreeController = HandsFreeController;
