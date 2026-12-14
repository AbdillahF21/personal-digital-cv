class NocSoundEngine {
  constructor() {
    this.ctx = null;
    this.currentAudio = null;
    this.activeAudios = new Set();
    this.isMuted = false;
    this.isUnlocked = false;
    this.mode = 'stopped'; // 'stopped' | 'intro' | 'ambient'
    this.listeners = new Set();
  }

  subscribe(fn) {
    this.listeners.add(fn);
    fn(this.getState());
    return () => this.listeners.delete(fn);
  }

  getState() {
    return {
      isMuted: this.isMuted,
      isUnlocked: this.isUnlocked,
      mode: this.mode,
    };
  }

  notify() {
    const state = this.getState();
    this.listeners.forEach((fn) => fn(state));
  }

  getTargetVolume(mode = this.mode) {
    if (this.isMuted) return 0;
    return mode === 'intro' ? 0.7 : 0.55;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    return this.ctx;
  }

  // Menghentikan dan membersihkan SELURUH pemutar audio agar tidak pernah dobel
  stopAll() {
    this.activeAudios.forEach((audio) => {
      try {
        audio.muted = true;
        audio.pause();
        audio.currentTime = 0;
        audio.removeAttribute('src');
        audio.load();
      } catch {
        // Abaikan error pembersihan audio
      }
    });
    this.activeAudios.clear();
    this.currentAudio = null;
  }

  createAudioElement(mode) {
    const primaryUrl =
      mode === 'intro' ? '/audio/luar.mp3' : '/audio/dalam.mp3';
    const fallbackUrl = mode === 'intro' ? '/luar.mp3' : '/dalam.mp3';

    const audio = new Audio(primaryUrl);
    audio.loop = true;
    audio.preload = 'auto';
    audio.muted = this.isMuted;
    audio.volume = this.getTargetVolume(mode);

    // Jika file ditaruh langsung di /public/ tanpa subfolder /audio/, coba fallback
    audio.addEventListener(
      'error',
      () => {
        if (!audio.dataset.triedFallback && this.currentAudio === audio) {
          audio.dataset.triedFallback = 'true';
          audio.src = fallbackUrl;
          if (!this.isMuted) {
            audio.play().catch(() => {});
          }
        }
      },
      { once: true }
    );

    this.activeAudios.add(audio);
    this.currentAudio = audio;
    return audio;
  }

  setMode(newMode) {
    if (
      this.mode === newMode &&
      this.currentAudio &&
      this.activeAudios.size === 1
    ) {
      if (!this.isMuted && this.currentAudio.paused) {
        this.currentAudio.play().catch(() => {});
      }
      return;
    }

    this.mode = newMode;
    this.stopAll();
    this.notify();

    if (newMode === 'stopped') return;

    const audio = this.createAudioElement(newMode);

    if (!this.isMuted) {
      audio
        .play()
        .then(() => {
          if (this.currentAudio === audio && !this.isMuted) {
            this.isUnlocked = true;
            this.notify();
          }
        })
        .catch(() => {
          // Jika browser menahan autoplay sebelum interaksi pertama,
          // audio akan otomatis berjalan pada sentuhan/klik pertama
        });
    }
  }

  async unlock() {
    const ctx = this.ensureContext();
    if (ctx && ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        // Abaikan jika gagal resume AudioContext
      }
    }

    if (this.isMuted) return false;

    if (!this.currentAudio && this.mode !== 'stopped') {
      this.createAudioElement(this.mode);
    }

    if (this.currentAudio) {
      this.currentAudio.muted = false;
      this.currentAudio.volume = this.getTargetVolume();
      if (this.currentAudio.paused) {
        try {
          await this.currentAudio.play();
        } catch {
          return false;
        }
      }
      if (!this.isUnlocked) {
        this.isUnlocked = true;
        this.notify();
      }
      return true;
    }

    return false;
  }

  playEnterClick() {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') return;

    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(240, t);
    osc.frequency.exponentialRampToValueAtTime(480, t + 0.14);

    filter.type = 'lowpass';
    filter.frequency.value = 720;

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.12, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.2);
  }

  toggleMute() {
    this.isMuted = !this.isMuted;

    if (this.isMuted) {
      // Langsung bisukan & hentikan semua audio aktif tanpa pengecualian
      this.activeAudios.forEach((audio) => {
        try {
          audio.muted = true;
          audio.pause();
        } catch {
          // Abaikan error
        }
      });
    } else {
      // Pastikan hanya ada 1 audio yang menyala kembali
      if (!this.currentAudio && this.mode !== 'stopped') {
        this.createAudioElement(this.mode);
      }

      this.activeAudios.forEach((audio) => {
        if (audio !== this.currentAudio) {
          audio.muted = true;
          audio.pause();
        }
      });

      if (this.currentAudio) {
        this.currentAudio.muted = false;
        this.currentAudio.volume = this.getTargetVolume();
        this.currentAudio
          .play()
          .then(() => {
            this.isUnlocked = true;
            this.notify();
          })
          .catch(() => {});
      }
    }

    this.notify();
    return this.isMuted;
  }
}

export const soundEngine = new NocSoundEngine();