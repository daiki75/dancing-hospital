/**
 * audio.js — ボイス・SE再生管理（モバイル自動再生制限解除 + フォールバック対応）
 *
 * - タイトル画面のタップイベントで unlock() を呼び出し、AudioContext & HTMLAudioElement を初期化。
 * - assets/voice/{voiceFile} の再生を試み、未配置・読み込み失敗時はエラーで止めず
 *   Web Speech API（ヒロイン別の声の高さ・話速設定）＋軽量SEへ安全にフォールバック。
 */
(function (global) {
  'use strict';

  const SPEAKER_VOICE_PROFILE = {
    rin: { pitch: 1.48, rate: 1.15, toneFreq: 660 },
    reika: { pitch: 0.92, rate: 0.94, toneFreq: 392 },
    fuwa: { pitch: 1.32, rate: 0.90, toneFreq: 523.25 },
    takaya: { pitch: 0.85, rate: 1.08, toneFreq: 330 },
    narration: { pitch: 1.0, rate: 1.05, toneFreq: 440 }
  };

  class AudioManager {
    constructor() {
      this.ctx = null;
      this.isMuted = false;
      this.isUnlocked = false;
      this.currentAudio = null;
      this.activePlaybackId = 0;
      this.lastVoicePayload = null;
      this.onVoiceStateChange = null;
      this.jaVoice = null;
      this._initSpeechVoices();
    }

    _initSpeechVoices() {
      try {
        if (!('speechSynthesis' in global) || !global.speechSynthesis) return;
        const pickVoice = () => {
          try {
            if (typeof global.speechSynthesis.getVoices !== 'function') return;
            const voices = global.speechSynthesis.getVoices() || [];
            // 日本語音声を優先選択
            this.jaVoice =
              voices.find((v) => v && v.lang === 'ja-JP' && /Kyoko|O-Ren|Haruka|Nanami|Google/i.test(v.name || '')) ||
              voices.find((v) => v && v.lang && v.lang.toLowerCase().startsWith('ja')) ||
              null;
          } catch (_) {
            this.jaVoice = null;
          }
        };
        pickVoice();
        if (typeof global.speechSynthesis.onvoiceschanged !== 'undefined') {
          global.speechSynthesis.onvoiceschanged = pickVoice;
        }
      } catch (_) {
        // Brave / WKWebView等でspeechSynthesisが制限されていても続行
      }
    }

    /**
     * ユーザー操作（タップ）直後に呼ぶことでモバイルSafari/Chromeの再生制限を解除
     */
    unlock(muted = false) {
      this.isMuted = Boolean(muted);
      try {
        const AudioCtx = global.AudioContext || global.webkitAudioContext;
        if (AudioCtx && !this.ctx) {
          this.ctx = new AudioCtx();
        }
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        // 無音バッファ再生でiOS Safariを確実に解錠
        if (this.ctx) {
          const buf = this.ctx.createBuffer(1, 1, 22050);
          const src = this.ctx.createBufferSource();
          src.buffer = buf;
          src.connect(this.ctx.destination);
          src.start(0);
        }
      } catch (_) {
        // AudioContext非対応でもゲームは続行
      }

      try {
        if (!this.currentAudio && typeof Audio !== 'undefined') {
          this.currentAudio = new Audio();
          this.currentAudio.preload = 'auto';
        }
      } catch (_) {
        this.currentAudio = null;
      }

      // Web Speech APIのウォームアップ
      if ('speechSynthesis' in global && global.speechSynthesis && !this.isMuted) {
        try {
          global.speechSynthesis.cancel();
        } catch (_) {}
      }

      this.isUnlocked = true;
      if (!this.isMuted) {
        this.playSE('start');
      }
    }

    setMuted(muted) {
      this.isMuted = Boolean(muted);
      if (this.isMuted) {
        this.stopVoice();
      }
    }

    toggleMute() {
      this.setMuted(!this.isMuted);
      if (!this.isMuted) {
        if (!this.isUnlocked) this.unlock(false);
        this.playSE('click');
      }
      return this.isMuted;
    }

    _notifyVoiceState(isPlaying) {
      if (typeof this.onVoiceStateChange === 'function') {
        this.onVoiceStateChange(isPlaying);
      }
    }

    stopVoice() {
      this.activePlaybackId += 1;
      if (this.currentAudio) {
        try {
          this.currentAudio.pause();
          this.currentAudio.currentTime = 0;
          this.currentAudio.onended = null;
          this.currentAudio.onerror = null;
        } catch (_) {}
      }
      if ('speechSynthesis' in global && global.speechSynthesis) {
        try {
          global.speechSynthesis.cancel();
        } catch (_) {}
      }
      this._notifyVoiceState(false);
    }

    /**
     * セリフボイス再生
     * 1) assets/voice/{voiceFile} があれば再生
     * 2) 読み込み失敗（未配置）時はWeb Speech APIで代替発声（ヒロイン/主人公のみ）
     */
    playVoice({ voiceFile, speaker, text }) {
      this.stopVoice();
      this.lastVoicePayload = { voiceFile, speaker, text };

      if (this.isMuted) {
        this._notifyVoiceState(false);
        return;
      }

      const playbackId = this.activePlaybackId;
      const cleanText = String(text || '').replace(/[「」『』（）()♪♥💊★☆]/g, '').trim();

      if (voiceFile && this.currentAudio) {
        const audio = this.currentAudio;
        let settled = false;

        const fallback = () => {
          if (settled || playbackId !== this.activePlaybackId) return;
          settled = true;
          this._playSpeechFallback(speaker, cleanText, playbackId);
        };

        audio.onended = () => {
          if (playbackId === this.activePlaybackId) {
            this._notifyVoiceState(false);
          }
        };
        audio.onerror = fallback;
        audio.onplaying = () => {
          if (playbackId === this.activePlaybackId) {
            this._notifyVoiceState(true);
          }
        };

        try {
          audio.src = `assets/voice/${voiceFile}`;
          const playPromise = audio.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(fallback);
          }
        } catch (_) {
          fallback();
        }
        return;
      }

      // voiceFile指定なしでもヒロインのセリフなら代替ボイス再生
      if (speaker && speaker !== 'narration' && cleanText) {
        this._playSpeechFallback(speaker, cleanText, playbackId);
      }
    }

    replayLastVoice() {
      if (this.lastVoicePayload && !this.isMuted) {
        this.playVoice(this.lastVoicePayload);
      }
    }

    _playSpeechFallback(speaker, cleanText, playbackId) {
      if (this.isMuted || playbackId !== this.activePlaybackId) return;
      if (!cleanText || speaker === 'narration') {
        this._notifyVoiceState(false);
        return;
      }

      const profile = SPEAKER_VOICE_PROFILE[speaker] || SPEAKER_VOICE_PROFILE.narration;

      if (
        'speechSynthesis' in global &&
        global.speechSynthesis &&
        typeof global.speechSynthesis.speak === 'function' &&
        typeof SpeechSynthesisUtterance !== 'undefined'
      ) {
        try {
          const utter = new SpeechSynthesisUtterance(cleanText);
          utter.lang = 'ja-JP';
          if (this.jaVoice) utter.voice = this.jaVoice;
          utter.pitch = profile.pitch;
          utter.rate = profile.rate;
          utter.volume = 0.85;

          utter.onstart = () => {
            if (playbackId === this.activePlaybackId) {
              this._notifyVoiceState(true);
            }
          };
          utter.onend = () => {
            if (playbackId === this.activePlaybackId) {
              this._notifyVoiceState(false);
            }
          };
          utter.onerror = () => {
            if (playbackId === this.activePlaybackId) {
              this._notifyVoiceState(false);
            }
          };

          this._notifyVoiceState(true);
          global.speechSynthesis.speak(utter);
          return;
        } catch (_) {
          // 下のビープ代替へ
        }
      }

      // SpeechSynthesis不可環境：軽いキャラボイス風チャイム＋インジケーター短時間表示
      this._playTone(profile.toneFreq, 0.08, 'triangle', 0.07);
      this._notifyVoiceState(true);
      setTimeout(() => {
        if (playbackId === this.activePlaybackId) {
          this._notifyVoiceState(false);
        }
      }, 650);
    }

    /**
     * Web Audio API による外部ファイル不要のレトロ・ときメモ風SE
     */
    playSE(type) {
      if (this.isMuted || !this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }

      switch (type) {
        case 'click':
          this._playTone(740, 0.055, 'sine', 0.08);
          break;
        case 'select':
          this._playSequence([
            { freq: 587.33, dur: 0.07, delay: 0 },
            { freq: 880, dur: 0.12, delay: 0.06 }
          ], 'triangle', 0.11);
          break;
        case 'start':
          this._playSequence([
            { freq: 523.25, dur: 0.09, delay: 0 },
            { freq: 659.25, dur: 0.09, delay: 0.08 },
            { freq: 783.99, dur: 0.09, delay: 0.16 },
            { freq: 1046.5, dur: 0.24, delay: 0.24 }
          ], 'triangle', 0.12);
          break;
        case 'love':
          // ときめき好感度アップ風キラキラ和音
          this._playSequence([
            { freq: 659.25, dur: 0.08, delay: 0 },
            { freq: 880, dur: 0.08, delay: 0.06 },
            { freq: 1174.66, dur: 0.1, delay: 0.12 },
            { freq: 1318.51, dur: 0.25, delay: 0.18 }
          ], 'sine', 0.11);
          break;
        case 'supplement':
          // サプリ投入ファンファーレ
          this._playSequence([
            { freq: 523.25, dur: 0.08, delay: 0 },
            { freq: 659.25, dur: 0.08, delay: 0.07 },
            { freq: 783.99, dur: 0.08, delay: 0.14 },
            { freq: 1046.5, dur: 0.14, delay: 0.21 },
            { freq: 1318.51, dur: 0.32, delay: 0.32 }
          ], 'sawtooth', 0.09);
          break;
        case 'stumble':
          // コミカルなズッコケSE
          this._playSequence([
            { freq: 392, dur: 0.09, delay: 0 },
            { freq: 311.13, dur: 0.09, delay: 0.09 },
            { freq: 220, dur: 0.22, delay: 0.18 }
          ], 'sawtooth', 0.08);
          break;
        case 'ending_happy':
          this._playSequence([
            { freq: 523.25, dur: 0.14, delay: 0 },
            { freq: 659.25, dur: 0.14, delay: 0.13 },
            { freq: 783.99, dur: 0.14, delay: 0.26 },
            { freq: 987.77, dur: 0.16, delay: 0.39 },
            { freq: 1046.5, dur: 0.45, delay: 0.54 }
          ], 'triangle', 0.12);
          break;
        case 'ending_bad':
          this._playSequence([
            { freq: 349.23, dur: 0.16, delay: 0 },
            { freq: 329.63, dur: 0.16, delay: 0.17 },
            { freq: 293.66, dur: 0.16, delay: 0.34 },
            { freq: 261.63, dur: 0.42, delay: 0.51 }
          ], 'sine', 0.1);
          break;
        default:
          break;
      }
    }

    _playTone(freq, duration, waveType = 'sine', volume = 0.1, startOffset = 0) {
      if (!this.ctx) return;
      try {
        const now = this.ctx.currentTime + startOffset;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = waveType;
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + duration + 0.02);
      } catch (_) {
        // Web Audio制限環境では無音で続行
      }
    }

    _playSequence(notes, waveType, volume) {
      notes.forEach((n) => {
        this._playTone(n.freq, n.dur, waveType, volume, n.delay);
      });
    }
  }

  global.AudioManager = AudioManager;
})(window);
