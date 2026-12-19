(function (root) {
  'use strict';

  const Data = root.MetroGame.Data;
  const Engine = root.MetroGame.Engine;
  const createAudioManager = root.MetroGame.createAudioManager;
  const createMetroMap = root.MetroGame.createMetroMap;

  function initApp() {
    const engine = Engine.createGameEngine();
    const audio = createAudioManager();

    // DOM 引用
    const mapSvg = document.getElementById('metro-map-svg');
    const targetNameEl = document.getElementById('target-station-name');
    const speakBtn = document.getElementById('btn-speak');
    const hintBtn = document.getElementById('btn-hint');
    const muteBtn = document.getElementById('btn-mute');
    const walletBtn = document.getElementById('btn-wallet');
    const walletCountEl = document.getElementById('wallet-count');
    const feedbackBanner = document.getElementById('feedback-banner');
    const feedbackText = document.getElementById('feedback-text');
    const progressDotsEl = document.getElementById('progress-dots');

    // 底部取票口 & 吐票展示区
    const slotLedPower = document.getElementById('led-power');
    const slotLedPrint = document.getElementById('led-print');
    const slotStatusText = document.getElementById('slot-status-text');
    const slotStubPreview = document.getElementById('slot-stub-preview');
    const slotTapPad = document.getElementById('kiosk-nfc-pad');

    // 出票抽屉/展示卡
    const ticketStage = document.getElementById('ticket-stage');
    const ticketPaper = document.getElementById('ticket-paper');
    const ticketHeaderBand = document.getElementById('ticket-header-band');
    const ticketSerialEl = document.getElementById('ticket-serial');
    const ticketCodeEl = document.getElementById('ticket-code');
    const ticketStationNameEl = document.getElementById('ticket-station-name');
    const ticketLineTagEl = document.getElementById('ticket-line-tag');
    const ticketStampEl = document.getElementById('ticket-stamp');
    const ticketMilestoneNote = document.getElementById('ticket-milestone-note');
    const nextBtn = document.getElementById('btn-next-station');
    const confettiLayer = document.getElementById('confetti-layer');

    // 我的车票本弹窗
    const walletModal = document.getElementById('wallet-modal');
    const walletGrid = document.getElementById('wallet-grid');
    const walletEmpty = document.getElementById('wallet-empty');
    const walletCloseBtn = document.getElementById('btn-wallet-close');

    let ejectTimer = null;

    // 构建交互地图
    const mapController = createMetroMap(mapSvg, Data, handleStationSelect);

    function setFeedback(kind, message) {
      feedbackBanner.className = 'feedback-banner is-' + kind;
      feedbackText.textContent = message;
    }

    function speakPrompt(station, customText) {
      if (!station) return;
      const text = customText || ('去' + station.name + '站');
      speakBtn.classList.add('is-speaking');
      audio.speak(text, {
        onStart: function () {
          speakBtn.classList.add('is-speaking');
        },
        onEnd: function () {
          speakBtn.classList.remove('is-speaking');
        }
      });
    }

    function renderProgressDots(snapshot) {
      progressDotsEl.innerHTML = '';
      const filled = snapshot.totalTickets > 0 && snapshot.roundProgress === 0
        ? snapshot.roundMilestone
        : snapshot.roundProgress;
      for (let i = 0; i < snapshot.roundMilestone; i++) {
        const dot = document.createElement('span');
        dot.className = 'progress-dot' + (i < filled ? ' is-filled' : '');
        dot.setAttribute('aria-hidden', 'true');
        progressDotsEl.appendChild(dot);
      }
    }

    function renderCurrentQuestion(shouldSpeak) {
      const snap = engine.getSnapshot();
      const station = snap.currentStation;
      if (!station) return;

      targetNameEl.textContent = station.name;
      targetNameEl.classList.remove('pop-in');
      void targetNameEl.offsetWidth;
      targetNameEl.classList.add('pop-in');

      mapController.clearTransientStates();
      setFeedback('idle', '请在线路图上点一点「' + station.name + '站」吧');

      slotLedPrint.classList.remove('is-printing', 'is-ready');
      slotStatusText.textContent = '找对车站后，车票就会从这里吐出来';
      slotStubPreview.classList.remove('is-peeking');

      walletCountEl.textContent = String(snap.totalTickets);
      renderProgressDots(snap);

      if (shouldSpeak) {
        speakPrompt(station);
      }
    }

    function spawnConfetti(isMilestone) {
      confettiLayer.innerHTML = '';
      const colors = ['#E53935', '#1976D2', '#F59E0B', '#10B981', '#EC4899', '#8B5CF6'];
      const count = isMilestone ? 36 : 20;
      for (let i = 0; i < count; i++) {
        const piece = document.createElement('span');
        piece.className = 'confetti-piece';
        const left = 12 + Math.random() * 76;
        const delay = Math.random() * 0.25;
        const dur = 0.85 + Math.random() * 0.65;
        const rot = Math.floor(Math.random() * 360);
        piece.style.left = left + '%';
        piece.style.backgroundColor = colors[i % colors.length];
        piece.style.animationDelay = delay.toFixed(2) + 's';
        piece.style.animationDuration = dur.toFixed(2) + 's';
        piece.style.setProperty('--rot', rot + 'deg');
        confettiLayer.appendChild(piece);
      }
    }

    function showEjectedTicket(result) {
      const station = result.target;
      const ticket = result.ticket;

      // 1. 底部取票口绿灯闪烁 + 露出车票纸头
      slotLedPrint.classList.remove('is-ready');
      slotLedPrint.classList.add('is-printing');
      slotStatusText.textContent = '正在出票：「' + station.name + '站」…';
      slotStubPreview.textContent = station.name + '站';
      slotStubPreview.classList.add('is-peeking');

      // 2. 填充车票票面内容
      ticketHeaderBand.className = 'ticket-header-band';
      if (station.isTransfer) {
        ticketHeaderBand.classList.add('is-transfer');
      } else {
        ticketHeaderBand.classList.add('is-' + station.lines[0]);
      }

      ticketSerialEl.textContent = ticket.serialText;
      ticketCodeEl.textContent = ticket.ticketCode;
      ticketStationNameEl.textContent = station.name + '站';
      ticketLineTagEl.textContent = ticket.lineLabel;
      ticketStampEl.innerHTML = station.stampSvg;
      ticketStampEl.style.backgroundColor = station.stampBg;
      ticketStampEl.style.borderColor = station.stampAccent;

      if (result.isMilestone) {
        ticketMilestoneNote.textContent = '太棒啦！已经收集了 ' + result.totalTickets + ' 张地铁票！';
        ticketMilestoneNote.hidden = false;
      } else {
        ticketMilestoneNote.hidden = true;
      }

      // 3. 播放打印机吐票音效并从取票口吐出完整车票
      if (ejectTimer) clearTimeout(ejectTimer);
      ejectTimer = setTimeout(function () {
        audio.playTicketPrint();
        slotLedPrint.classList.remove('is-printing');
        slotLedPrint.classList.add('is-ready');
        slotStatusText.textContent = '车票吐出来啦！请收好车票';

        ticketStage.hidden = false;
        ticketPaper.classList.remove('is-ejecting');
        void ticketPaper.offsetWidth;
        ticketPaper.classList.add('is-ejecting');

        spawnConfetti(result.isMilestone);
        engine.markTicketReady();

        if (result.isMilestone) {
          setTimeout(function () {
            audio.playMilestoneFanfare();
          }, 420);
        }

        // 友好语音播报出票
        const praise = result.isMilestone
          ? '太棒啦！去' + station.name + '站的车票出来啦，你已经收集了' + result.totalTickets + '张车票！'
          : '答对啦！这是去' + station.name + '站的车票！';
        speakPrompt(station, praise);
      }, 360);
    }

    function handleStationSelect(stationId) {
      const result = engine.selectStation(stationId);
      if (result.status === 'ignored') return;

      if (result.status === 'wrong') {
        audio.playGentleRetry();
        mapController.showWrongFeedback(result.tapped.id);

        const gentleMsg = '这里是「' + result.tapped.name + '站」哦，我们再找找「' + result.target.name + '站」吧！';
        setFeedback('gentle', gentleMsg);

        if (result.hintVisible) {
          mapController.showHint(result.target.id);
        }

        // 温和读出点到的站名，顺便帮助孩子多认一个词
        speakPrompt(result.target, '这里是' + result.tapped.name + '站，再找找' + result.target.name + '站吧');
        return;
      }

      if (result.status === 'correct') {
        audio.playMetroChime();
        mapController.showCorrectFeedback(result.target.id);
        setFeedback('success', '答对啦！正在吐出「' + result.target.name + '站」的车票…');

        const snap = engine.getSnapshot();
        walletCountEl.textContent = String(snap.totalTickets);
        renderProgressDots(snap);

        showEjectedTicket(result);
      }
    }

    function collectTicketAndContinue() {
      const snap = engine.getSnapshot();
      if (snap.phase === 'asking') return;

      audio.playCollectTicket();
      ticketStage.hidden = true;
      ticketPaper.classList.remove('is-ejecting');
      slotStubPreview.classList.remove('is-peeking');
      confettiLayer.innerHTML = '';

      engine.nextQuestion();
      renderCurrentQuestion(true);
    }

    function openWalletModal() {
      audio.playSoftTap();
      const snap = engine.getSnapshot();
      walletGrid.innerHTML = '';

      if (!snap.tickets.length) {
        walletEmpty.hidden = false;
      } else {
        walletEmpty.hidden = true;
        // 最新的车票排在前面
        snap.tickets.slice().reverse().forEach(function (ticket) {
          const station = Data.getStationById(ticket.stationId);
          const card = document.createElement('button');
          card.type = 'button';
          card.className = 'wallet-ticket-card ' + (ticket.isTransfer ? 'is-transfer' : 'is-' + ticket.lines[0]);
          card.setAttribute('aria-label', '点击听站名：' + ticket.stationName + '站');

          const top = document.createElement('div');
          top.className = 'wallet-ticket-top';
          top.innerHTML = '<span>' + ticket.serialText + '</span><span>' + ticket.ticketCode + '</span>';

          const body = document.createElement('div');
          body.className = 'wallet-ticket-body';

          const stamp = document.createElement('div');
          stamp.className = 'wallet-ticket-stamp';
          if (station) {
            stamp.innerHTML = station.stampSvg;
            stamp.style.backgroundColor = station.stampBg;
          }

          const info = document.createElement('div');
          info.className = 'wallet-ticket-info';
          info.innerHTML =
            '<div class="wallet-ticket-name">' + ticket.stationName + '站</div>' +
            '<div class="wallet-ticket-line">' + ticket.lineLabel + '</div>';

          body.appendChild(stamp);
          body.appendChild(info);
          card.appendChild(top);
          card.appendChild(body);

          card.addEventListener('click', function () {
            audio.playSoftTap();
            if (station) {
              speakPrompt(station, '去' + station.name + '站');
            }
          });

          walletGrid.appendChild(card);
        });
      }

      walletModal.hidden = false;
    }

    function closeWalletModal() {
      audio.playSoftTap();
      walletModal.hidden = true;
    }

    // 绑定控制按钮事件
    speakBtn.addEventListener('click', function () {
      const station = engine.getCurrentStation();
      audio.playSoftTap();
      speakPrompt(station);
    });

    // 点大字目标牌也可以重读一遍
    targetNameEl.addEventListener('click', function () {
      const station = engine.getCurrentStation();
      audio.playSoftTap();
      speakPrompt(station);
    });

    hintBtn.addEventListener('click', function () {
      const station = engine.getCurrentStation();
      if (!station) return;
      if (engine.requestHint()) {
        audio.playSoftTap();
        mapController.showHint(station.id);
        setFeedback('idle', '小星星亮起来的地方就是「' + station.name + '站」哦！');
        speakPrompt(station, '找一找发光的地方，去' + station.name + '站');
      }
    });

    muteBtn.addEventListener('click', function () {
      const nextMuted = audio.setMuted(!audio.isMuted());
      muteBtn.setAttribute('aria-pressed', String(nextMuted));
      muteBtn.classList.toggle('is-muted', nextMuted);
      muteBtn.querySelector('.btn-label').textContent = nextMuted ? '已静音' : '声音开';
      muteBtn.querySelector('.btn-icon').textContent = nextMuted ? '🔇' : '🔊';
      if (!nextMuted) {
        audio.playSoftTap();
      }
    });

    nextBtn.addEventListener('click', collectTicketAndContinue);
    ticketPaper.addEventListener('click', collectTicketAndContinue);

    walletBtn.addEventListener('click', openWalletModal);
    walletCloseBtn.addEventListener('click', closeWalletModal);
    walletModal.addEventListener('click', function (evt) {
      if (evt.target === walletModal) {
        closeWalletModal();
      }
    });

    if (slotTapPad) {
      slotTapPad.addEventListener('click', function () {
        audio.playSoftTap();
        slotTapPad.classList.remove('is-pinged');
        void slotTapPad.offsetWidth;
        slotTapPad.classList.add('is-pinged');
      });
    }

    // 键盘快捷键（方便桌面家长辅助：Space 重读，Escape 关弹窗）
    document.addEventListener('keydown', function (evt) {
      if (evt.key === 'Escape' && !walletModal.hidden) {
        closeWalletModal();
      }
    });

    // 电源指示灯常亮
    slotLedPower.classList.add('is-on');

    // 渲染首题并尝试自动朗读（若浏览器策略阻止自动朗读，首次点击大喇叭或车站后无缝解锁）
    renderCurrentQuestion(true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
}(typeof globalThis !== 'undefined' ? globalThis : this));
