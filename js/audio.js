(function (root) {
  'use strict';

  root.MetroGame = root.MetroGame || {};

  function createAudioManager() {
    let muted = false;
    let audioCtx = null;
    let zhVoice = null;
    let speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

    function pickChineseVoice() {
      if (!speechSupported) return null;
      const voices = window.speechSynthesis.getVoices() || [];
      if (!voices.length) return null;

      // 优先选择更自然、适合小朋友听的中文普通话声音
      const preferredPatterns = [
        /flo\s*\(.*中国大陆/i,
        /语舒/i,
        /sandy\s*\(.*中国大陆/i,
        /shelley\s*\(.*中国大陆/i,
        /tingting|婷婷/i,
        /xiaoxiao|晓晓/i,
        /google.*普通话/i,
        /google.*zh[-_]?cn/i,
        /enhanced|premium|neural|natural/i,
        /sinji/i,
        /meijia|美佳|美嘉/i
      ];

      const zhVoices = voices.filter(function (v) {
        return v.lang && v.lang.toLowerCase().indexOf('zh') === 0;
      });

      const zhCnVoices = zhVoices.filter(function (v) {
        const lang = v.lang.toLowerCase();
        return lang === 'zh-cn' || lang === 'zh_cn' || lang.indexOf('zh-hans') === 0;
      });

      const pool = zhCnVoices.length ? zhCnVoices : zhVoices;
      if (!pool.length) return null;

      const avoid = /grandpa|grandma|rocko|reed|eddy|男|male/i;
      const friendly = pool.filter(function (v) {
        return !avoid.test(v.name || '');
      });
      const ranked = friendly.length ? friendly : pool;

      for (let i = 0; i < preferredPatterns.length; i++) {
        const matched = ranked.find(function (v) {
          return preferredPatterns[i].test(v.name || '');
        });
        if (matched) return matched;
      }

      const localFriendly = ranked.find(function (v) { return v.localService; });
      return localFriendly || ranked[0];
    }

    if (speechSupported) {
      zhVoice = pickChineseVoice();
      if (typeof window.speechSynthesis.addEventListener === 'function') {
        window.speechSynthesis.addEventListener('voiceschanged', function () {
          zhVoice = pickChineseVoice();
        });
      }
    }

    function ensureAudioContext() {
      if (muted) return null;
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return null;
      if (!audioCtx) {
        try {
          audioCtx = new AudioContextCtor();
        } catch (_err) {
          return null;
        }
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(function () {});
      }
      return audioCtx;
    }

    function playTone(ctx, freq, startOffset, duration, type, peakGain) {
      const now = ctx.currentTime + startOffset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peakGain || 0.14, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    // 温和提示音（木琴双音，绝不刺耳）
    function playGentleRetry() {
      const ctx = ensureAudioContext();
      if (!ctx) return;
      playTone(ctx, 392.0, 0, 0.16, 'triangle', 0.12); // G4
      playTone(ctx, 329.63, 0.12, 0.22, 'sine', 0.11); // E4
    }

    // 地铁到站叮咚提示音（答对）
    function playMetroChime() {
      const ctx = ensureAudioContext();
      if (!ctx) return;
      playTone(ctx, 523.25, 0.0, 0.26, 'sine', 0.15);   // C5
      playTone(ctx, 659.25, 0.11, 0.28, 'sine', 0.15);  // E5
      playTone(ctx, 783.99, 0.22, 0.34, 'sine', 0.16);  // G5
      playTone(ctx, 1046.5, 0.34, 0.55, 'triangle', 0.14); // C6
    }

    // 模拟车票打印机吐票的清脆咔哒声
    function playTicketPrint() {
      const ctx = ensureAudioContext();
      if (!ctx) return;
      const clicks = [0, 0.07, 0.14, 0.21, 0.28, 0.36];
      clicks.forEach(function (offset, idx) {
        playTone(ctx, 900 + idx * 55, offset, 0.04, 'square', 0.032);
      });
      // 出票完成叮一声
      playTone(ctx, 880, 0.48, 0.22, 'sine', 0.11);
    }

    // 收好车票的清脆气泡音
    function playCollectTicket() {
      const ctx = ensureAudioContext();
      if (!ctx) return;
      playTone(ctx, 587.33, 0, 0.12, 'sine', 0.12);
      playTone(ctx, 880.0, 0.08, 0.18, 'triangle', 0.13);
    }

    // 收集满 5 张车票的小小庆祝旋律
    function playMilestoneFanfare() {
      const ctx = ensureAudioContext();
      if (!ctx) return;
      const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
      const times = [0, 0.1, 0.2, 0.32, 0.48, 0.58];
      notes.forEach(function (freq, i) {
        playTone(ctx, freq, times[i], i === notes.length - 1 ? 0.5 : 0.16, 'triangle', 0.13);
      });
    }

    // 轻触辅助按键音效
    function playSoftTap() {
      const ctx = ensureAudioContext();
      if (!ctx) return;
      playTone(ctx, 620, 0, 0.07, 'sine', 0.07);
    }

    function speak(text, callbacks) {
      if (muted || !speechSupported || !text) {
        if (callbacks && typeof callbacks.onEnd === 'function') {
          callbacks.onEnd();
        }
        return false;
      }

      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'zh-CN';
        utter.rate = 0.82;
        utter.pitch = 1.06;
        utter.volume = 1.0;

        if (!zhVoice) {
          zhVoice = pickChineseVoice();
        }
        if (zhVoice) {
          utter.voice = zhVoice;
        }

        if (callbacks && typeof callbacks.onStart === 'function') {
          utter.onstart = callbacks.onStart;
        }
        if (callbacks && typeof callbacks.onEnd === 'function') {
          utter.onend = callbacks.onEnd;
          utter.onerror = callbacks.onEnd;
        }

        window.speechSynthesis.speak(utter);
        return true;
      } catch (_err) {
        if (callbacks && typeof callbacks.onEnd === 'function') {
          callbacks.onEnd();
        }
        return false;
      }
    }

    function stopSpeech() {
      if (speechSupported) {
        try {
          window.speechSynthesis.cancel();
        } catch (_err) {}
      }
    }

    function setMuted(nextMuted) {
      muted = Boolean(nextMuted);
      if (muted) {
        stopSpeech();
      }
      return muted;
    }

    function isMuted() {
      return muted;
    }

    return {
      speak: speak,
      stopSpeech: stopSpeech,
      setMuted: setMuted,
      isMuted: isMuted,
      playGentleRetry: playGentleRetry,
      playMetroChime: playMetroChime,
      playTicketPrint: playTicketPrint,
      playCollectTicket: playCollectTicket,
      playMilestoneFanfare: playMilestoneFanfare,
      playSoftTap: playSoftTap,
      isSpeechSupported: function () { return speechSupported; }
    };
  }

  root.MetroGame.createAudioManager = createAudioManager;
}(typeof globalThis !== 'undefined' ? globalThis : this));
