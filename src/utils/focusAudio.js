// Unified Focus Audio Engine: Web Audio API ambient soundscapes + local MP3/audio playback

class FocusAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.nodes = [];
    this.audioEl = null;
    this.currentFileTrackId = null;
    this.volume = 0.55;
    this.isPlaying = false;
  }

  ensureContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  start(track, volume = this.volume) {
    this.volume = volume;

    // Local MP3 / uploaded audio file playback
    if (track?.type === 'file' && track?.url) {
      this.stopSynth();

      if (this.audioEl && this.currentFileTrackId === track.id) {
        this.audioEl.volume = Math.max(0, Math.min(1, this.volume));
        this.audioEl.play().catch(() => {});
        this.isPlaying = true;
        return;
      }

      this.stopFileAudio(true);
      const audio = new Audio(track.url);
      audio.loop = true;
      audio.volume = Math.max(0, Math.min(1, this.volume));
      audio.play().catch(() => {});
      this.audioEl = audio;
      this.currentFileTrackId = track.id;
      this.isPlaying = true;
      return;
    }

    // Built-in Web Audio API ambient soundscape
    this.stopFileAudio(true);
    this.stopSynth();

    const ctx = this.ensureContext();
    if (!ctx) return;

    this.isPlaying = true;

    this.masterGain = ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    this.masterGain.gain.linearRampToValueAtTime(
      Math.max(0.001, this.volume * 0.28),
      ctx.currentTime + 0.6
    );
    this.masterGain.connect(ctx.destination);

    // 1. Warm ambient chord pad
    const freqs = track?.freqs || [220, 277.18, 329.63, 415.3];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(track?.cutoff || 580, ctx.currentTime);

      gain.gain.setValueAtTime(0.16 / freqs.length, ctx.currentTime);

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(0.12 + idx * 0.04, ctx.currentTime);
      lfoGain.gain.setValueAtTime(0.025 / freqs.length, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start();
      lfo.start();
      this.nodes.push(osc, lfo);
    });

    // 2. Smooth brown/rain noise texture
    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 2.8;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'lowpass';
    noiseFilter.frequency.setValueAtTime(track?.noiseCutoff || 720, ctx.currentTime);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(track?.noiseLevel ?? 0.16, ctx.currentTime);

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(this.masterGain);
    noise.start();
    this.nodes.push(noise);
  }

  setVolume(volume) {
    this.volume = volume;
    if (this.audioEl) {
      this.audioEl.volume = Math.max(0, Math.min(1, volume));
    }
    if (this.masterGain && this.ctx && this.isPlaying) {
      this.masterGain.gain.setTargetAtTime(
        Math.max(0.0001, volume * 0.28),
        this.ctx.currentTime,
        0.08
      );
    }
  }

  pause() {
    this.isPlaying = false;
    this.stopSynth();
    if (this.audioEl) {
      this.audioEl.pause();
    }
  }

  stopSynth() {
    this.nodes.forEach((node) => {
      try {
        node.stop();
      } catch {
        // already stopped
      }
    });
    this.nodes = [];
  }

  stopFileAudio(reset = false) {
    if (this.audioEl) {
      this.audioEl.pause();
      if (reset) {
        this.audioEl.currentTime = 0;
        this.audioEl = null;
        this.currentFileTrackId = null;
      }
    }
  }

  stop() {
    this.isPlaying = false;
    this.stopSynth();
    this.stopFileAudio(true);
  }

  playSuccessChime() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.1);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + i * 0.1 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.1 + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.1);
      osc.stop(ctx.currentTime + i * 0.1 + 0.6);
    });
  }
}

export const focusAudio = new FocusAudioEngine();
