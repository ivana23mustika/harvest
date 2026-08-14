/**
 * SISTEM AUDIO: Web Audio Synthesizer (Retro-Cute Sound FX & Cozy Melodies) + Web Speech API (Mandarin Voice)
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.soundEnabled = true;
    this.bgmEnabled = false;
    this.bgmTimer = null;
    this.chineseVoice = null;
    this.speechRate = 0.82; // Kecepatan nyaman untuk anak kelas 1 SD

    this.initAudioContext();
    this.initSpeech();
  }

  initAudioContext() {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
      }
    } catch (e) {
      console.warn('Web Audio API not supported on this browser', e);
    }
  }

  ensureContext() {
    if (!this.ctx) {
      this.initAudioContext();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  initSpeech() {
    if ('speechSynthesis' in window) {
      const loadVoices = () => {
        const voices = window.speechSynthesis.getVoices();
        // Cari suara Mandarin (zh-CN atau zh-TW / cmn)
        this.chineseVoice = voices.find(v => v.lang.includes('zh-CN') || v.lang.includes('zh') || v.lang.includes('cmn')) || null;
      };

      loadVoices();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
    }
  }

  /**
   * Pelafalan Bahasa Mandarin untuk Anak
   * @param {string} text - Teks Hanzi atau Pinyin
   * @param {number} rate - Kecepatan (default 0.82)
   */
  speak(text, rate = null) {
    if (!('speechSynthesis' in window)) return;
    
    window.speechSynthesis.cancel(); // Stop suara sebelumnya

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = rate || this.speechRate;
    utterance.pitch = 1.1; // Nada suara sedikit ceria & imut untuk anak-anak

    if (this.chineseVoice) {
      utterance.voice = this.chineseVoice;
    }

    window.speechSynthesis.speak(utterance);
  }

  /**
   * EFEK SUARA PROCEDURAL DENGAN WEB AUDIO API (Imut & Ringan)
   */

  // 1. Tombol & UI Pop
  playPop() {
    if (!this.soundEnabled || !this.ctx) return;
    this.ensureContext();
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(450, t);
    osc.frequency.exponentialRampToValueAtTime(880, t + 0.08);

    gain.gain.setValueAtTime(0.25, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.08);
  }

  // 2. Efek Siram Air (Water Splash)
  playWater() {
    if (!this.soundEnabled || !this.ctx) return;
    this.ensureContext();
    const t = this.ctx.currentTime;
    
    // Kombinasi gelembung nada tinggi
    [520, 680, 840, 980].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const startT = t + idx * 0.06;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startT);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.3, startT + 0.09);

      gain.gain.setValueAtTime(0.2, startT);
      gain.gain.exponentialRampToValueAtTime(0.001, startT + 0.09);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(startT);
      osc.stop(startT + 0.09);
    });
  }

  // 3. Efek Panen Menyenangkan (Harvest Chime)
  playHarvest() {
    if (!this.soundEnabled || !this.ctx) return;
    this.ensureContext();
    const t = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6 (Major Chord Arpeggio)

    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const startT = t + idx * 0.07;

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startT);

      gain.gain.setValueAtTime(0.28, startT);
      gain.gain.exponentialRampToValueAtTime(0.001, startT + 0.35);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(startT);
      osc.stop(startT + 0.35);
    });
  }

  // 4. Efek Koin Emas (Coin Ding)
  playCoin() {
    if (!this.soundEnabled || !this.ctx) return;
    this.ensureContext();
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'square';
    osc.frequency.setValueAtTime(987.77, t); // B5
    osc.frequency.setValueAtTime(1318.51, t + 0.07); // E6

    gain.gain.setValueAtTime(0.15, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.35);
  }

  // 5. Jawaban Benar (Correct Ping)
  playCorrect() {
    if (!this.soundEnabled || !this.ctx) return;
    this.ensureContext();
    const t = this.ctx.currentTime;
    const notes = [587.33, 880]; // D5 -> A5

    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const startT = t + idx * 0.09;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startT);

      gain.gain.setValueAtTime(0.28, startT);
      gain.gain.exponentialRampToValueAtTime(0.001, startT + 0.25);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(startT);
      osc.stop(startT + 0.25);
    });
  }

  // 6. Coba Lagi (Gentle Wrong Boing)
  playWrong() {
    if (!this.soundEnabled || !this.ctx) return;
    this.ensureContext();
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(320, t);
    osc.frequency.exponentialRampToValueAtTime(190, t + 0.2);

    gain.gain.setValueAtTime(0.2, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.2);
  }

  // 7. Fanfare Level Up / Prestasi
  playFanfare() {
    if (!this.soundEnabled || !this.ctx) return;
    this.ensureContext();
    const t = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];

    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const startT = t + idx * 0.1;

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startT);

      gain.gain.setValueAtTime(0.3, startT);
      gain.gain.exponentialRampToValueAtTime(0.001, startT + (idx === notes.length - 1 ? 0.6 : 0.25));

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(startT);
      osc.stop(startT + (idx === notes.length - 1 ? 0.6 : 0.25));
    });
  }

  // 8. Suara Hewan Ternak Imut (Cute Animal Voices)
  playAnimal(type) {
    if (!this.soundEnabled || !this.ctx) return;
    this.ensureContext();
    const t = this.ctx.currentTime;

    if (type === 'anim_cow') {
      // Moo: rendah dan turun naik lembut
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(140, t);
      osc.frequency.linearRampToValueAtTime(160, t + 0.2);
      osc.frequency.linearRampToValueAtTime(120, t + 0.6);

      gain.gain.setValueAtTime(0.2, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.65);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.65);
    } else if (type === 'anim_chicken') {
      // Cluck cluck
      [600, 750, 650].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const st = t + i * 0.09;
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, st);
        gain.gain.setValueAtTime(0.22, st);
        gain.gain.exponentialRampToValueAtTime(0.001, st + 0.08);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(st);
        osc.stop(st + 0.08);
      });
    } else if (type === 'anim_sheep') {
      // Mbeeek vibrato
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(320, t);
      osc.frequency.linearRampToValueAtTime(360, t + 0.15);
      osc.frequency.linearRampToValueAtTime(290, t + 0.4);

      gain.gain.setValueAtTime(0.25, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.45);
    } else {
      // Default cute blip
      this.playPop();
    }
  }

  // 9. BGM Kalimba / Cozy Farm Synthesizer (Harmonis & Damai)
  toggleBGM() {
    this.bgmEnabled = !this.bgmEnabled;
    if (this.bgmEnabled) {
      this.startCozyBGM();
    } else {
      this.stopCozyBGM();
    }
    return this.bgmEnabled;
  }

  startCozyBGM() {
    if (!this.ctx) this.initAudioContext();
    this.ensureContext();

    const melody = [
      { note: 523.25, dur: 0.4 }, // C5
      { note: 659.25, dur: 0.4 }, // E5
      { note: 783.99, dur: 0.4 }, // G5
      { note: 880.00, dur: 0.4 }, // A5
      { note: 783.99, dur: 0.4 }, // G5
      { note: 659.25, dur: 0.4 }, // E5
      { note: 587.33, dur: 0.6 }, // D5
      { note: 523.25, dur: 0.8 }, // C5
    ];

    let step = 0;
    const playNextNote = () => {
      if (!this.bgmEnabled || !this.ctx) return;
      
      const t = this.ctx.currentTime;
      const current = melody[step % melody.length];
      
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(current.note, t);

      // Sentuhan Kalimba: Attack cepat, decay lembut
      gain.gain.setValueAtTime(0.08, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + current.dur * 0.9);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + current.dur);

      step++;
      this.bgmTimer = setTimeout(playNextNote, current.dur * 1000);
    };

    playNextNote();
  }

  stopCozyBGM() {
    if (this.bgmTimer) {
      clearTimeout(this.bgmTimer);
      this.bgmTimer = null;
    }
  }
}

// Global Sound instance
const audio = new SoundEngine();
