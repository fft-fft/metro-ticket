(function (root) {
  'use strict';

  const Data = root.MetroGame.Data;
  const Engine = root.MetroGame.Engine;
  const createAudioManager = root.MetroGame.createAudioManager;
  const createMetroMap = root.MetroGame.createMetroMap;

  function buildTicketHeaderBg(lines) {
    if (!lines || !lines.length) return '#1A355B';
    if (lines.length === 1) {
      const line = Data.getLineById(lines[0]);
      return line ? line.color : '#1A355B';
    }
    const stops = lines.map(function (lid, idx) {
      const line = Data.getLineById(lid);
      const color = line ? line.color : '#1A355B';
      const pct = Math.round((idx / (lines.length - 1)) * 100);
      return color + ' ' + pct + '%';
    });
    return 'linear-gradient(90deg, ' + stops.join(', ') + ')';
  }

  function createLineBadgeEl(lineId, extraClass) {
    const line = Data.getLineById(lineId);
    const span = document.createElement('span');
    span.className = 'sh-line-badge' + (extraClass ? ' ' + extraClass : '');
    if (line) {
      span.style.backgroundColor = line.color;
      span.style.color = line.textColor;
      span.textContent = line.shortName;
      span.title = line.name;
    } else {
      span.textContent = String(lineId);
    }
    return span;
  }

  function initApp() {
    const engine = Engine.createGameEngine({ poolMode: 'starter' });
    const audio = createAudioManager();

    // DOM 引用
    const mapSvg = document.getElementById('metro-map-svg');
    const networkMapPane = document.getElementById('network-map-pane');
    const lineDetailPane = document.getElementById('line-detail-pane');
    const lineDetailBanner = document.getElementById('line-detail-banner');
    const lineDetailBadge = document.getElementById('line-detail-badge');
    const lineDetailName = document.getElementById('line-detail-name');
    const lineDetailSummary = document.getElementById('line-detail-summary');
    const lineStationGrid = document.getElementById('line-station-grid');
    const backNetworkBtn = document.getElementById('btn-back-network');
    const lineSelectorBar = document.getElementById('line-selector-bar');

    const zoomInBtn = document.getElementById('btn-zoom-in');
    const zoomOutBtn = document.getElementById('btn-zoom-out');
    const zoomResetBtn = document.getElementById('btn-zoom-reset');

    const targetNameEl = document.getElementById('target-station-name');
    const targetSuffixEl = document.getElementById('target-station-suffix');
    const targetLineBadgesEl = document.getElementById('target-line-badges');
    const speakBtn = document.getElementById('btn-speak');
    const hintBtn = document.getElementById('btn-hint');
    const muteBtn = document.getElementById('btn-mute');
    const walletBtn = document.getElementById('btn-wallet');
    const walletCountEl = document.getElementById('wallet-count');
    const feedbackBanner = document.getElementById('feedback-banner');
    const feedbackText = document.getElementById('feedback-text');
    const progressDotsEl = document.getElementById('progress-dots');
    const poolStarterBtn = document.getElementById('btn-pool-starter');
    const poolAllBtn = document.getElementById('btn-pool-all');

    // 底部取票口 & 吐票展示区
    const slotLedPower = document.getElementById('led-power');
    const slotLedPrint = document.getElementById('led-print');
    const slotStatusText = document.getElementById('slot-status-text');
    const slotStubPreview = document.getElementById('slot-stub-preview');
    const slotTapPad = document.getElementById('kiosk-nfc-pad');

    // 出票展示卡
    const ticketStage = document.getElementById('ticket-stage');
    const ticketPaper = document.getElementById('ticket-paper');
    const ticketHeaderBand = document.getElementById('ticket-header-band');
    const ticketSerialEl = document.getElementById('ticket-serial');
    const ticketStationNameEl = document.getElementById('ticket-station-name');
    const ticketLinePillsEl = document.getElementById('ticket-line-pills');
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

    let activeLineView = 'all'; // 'all' 或 '1'|'2'|'3'|'4'|'8'|'9'|'10'
    let ejectTimer = null;
    const lineCardNodes = Object.create(null);

    poolStarterBtn.textContent = '启蒙' + Data.STARTER_STATIONS.length + '站';
    poolAllBtn.textContent = '全网' + Data.STATIONS.length + '站';
    poolAllBtn.title = '挑战全部 ' + Data.STATIONS.length + ' 座上海地铁车站';

    // 构建真实上海地铁全网互动图
    const mapController = createMetroMap(mapSvg, Data, handleStationSelect);

    // 构建底部上海地铁官方标准色线路快选按钮条
    function buildLineSelectorBar() {
      Data.LINE_ORDER.forEach(function (lineId) {
        const line = Data.getLineById(lineId);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'line-tab';
        btn.setAttribute('data-line-view', lineId);
        btn.setAttribute('aria-label', '查看上海地铁' + line.name + '全部车站');

        const dot = document.createElement('span');
        dot.className = 'line-tab-dot';
        dot.style.backgroundColor = line.color;
        dot.style.color = line.textColor;
        dot.textContent = line.shortName;

        const label = document.createElement('span');
        label.textContent = line.name;

        btn.appendChild(dot);
        btn.appendChild(label);
        lineSelectorBar.appendChild(btn);
      });

      lineSelectorBar.addEventListener('click', function (evt) {
        const btn = evt.target.closest('.line-tab');
        if (!btn) return;
        const viewId = btn.getAttribute('data-line-view');
        if (!viewId) return;
        audio.playSoftTap();
        switchMapView(viewId);
      });
    }

    function updateLineTabStates(hintLineIds) {
      const hintSet = new Set(hintLineIds || []);
      const tabs = lineSelectorBar.querySelectorAll('.line-tab');
      tabs.forEach(function (tab) {
        const viewId = tab.getAttribute('data-line-view');
        tab.classList.toggle('is-active', viewId === activeLineView);
        tab.classList.toggle('is-hint-line', hintSet.has(viewId));
      });
    }

    function renderLineDetailView(lineId) {
      const line = Data.getLineById(lineId);
      if (!line) return;
      const stations = Data.getLineStations(lineId);

      lineDetailBanner.style.backgroundColor = line.softColor;
      lineDetailBanner.style.borderBottomColor = line.color;
      lineDetailBadge.style.backgroundColor = line.color;
      lineDetailBadge.style.color = line.textColor;
      lineDetailBadge.textContent = line.shortName;
      lineDetailName.textContent = '上海地铁 ' + line.name + (line.isLoop ? '（环线）' : '');
      lineDetailSummary.textContent = line.summary + ' · 共 ' + stations.length + ' 站';

      lineStationGrid.innerHTML = '';
      Object.keys(lineCardNodes).forEach(function (k) { delete lineCardNodes[k]; });

      stations.forEach(function (st, idx) {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'line-station-card' + (st.isTransfer ? ' is-transfer' : '');
        card.setAttribute('data-station-id', st.id);
        card.setAttribute('role', 'listitem');
        card.style.setProperty('--line-color', line.color);

        const topBar = document.createElement('div');
        topBar.className = 'line-card-track';
        const seq = document.createElement('span');
        seq.className = 'line-card-seq';
        seq.textContent = String(idx + 1).padStart(2, '0');
        const dot = document.createElement('span');
        dot.className = 'line-card-dot';
        topBar.appendChild(seq);
        topBar.appendChild(dot);

        const nameEl = document.createElement('div');
        nameEl.className = 'line-card-name' + (st.name.length >= 6 ? ' is-long' : '');
        nameEl.textContent = st.name;

        const badgesWrap = document.createElement('div');
        badgesWrap.className = 'line-card-badges';
        if (st.isTransfer) {
          st.lines.forEach(function (lid) {
            badgesWrap.appendChild(createLineBadgeEl(lid, 'is-mini'));
          });
        } else {
          const singleTag = document.createElement('span');
          singleTag.className = 'line-card-single-tag';
          singleTag.textContent = line.name;
          badgesWrap.appendChild(singleTag);
        }

        card.appendChild(topBar);
        card.appendChild(nameEl);
        card.appendChild(badgesWrap);

        card.addEventListener('click', function () {
          handleStationSelect(st.id);
        });

        lineCardNodes[st.id] = card;
        lineStationGrid.appendChild(card);
      });

      // 若当前处于提示状态且目标站就在本线，立即同步点亮
      const snap = engine.getSnapshot();
      if (snap.hintVisible && snap.currentStation && lineCardNodes[snap.currentStation.id]) {
        lineCardNodes[snap.currentStation.id].classList.add('is-hint');
      }
    }

    function switchMapView(viewId) {
      activeLineView = viewId;
      if (viewId === 'all') {
        networkMapPane.hidden = false;
        lineDetailPane.hidden = true;
        const current = engine.getCurrentStation();
        if (current) mapController.focusStation(current.id);
      } else {
        networkMapPane.hidden = true;
        lineDetailPane.hidden = false;
        renderLineDetailView(viewId);
      }
      const snap = engine.getSnapshot();
      updateLineTabStates(snap.hintVisible && snap.currentStation ? snap.currentStation.lines : []);
    }

    function setFeedback(kind, message) {
      feedbackBanner.className = 'feedback-banner is-' + kind;
      feedbackText.textContent = message;
    }

    function speakPrompt(station, customText) {
      if (!station) return;
      const text = customText || ('去' + Data.formatSpokenTitle(station));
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

    function renderTargetLineBadges(station) {
      targetLineBadgesEl.innerHTML = '';
      if (!station || !station.lines) return;
      station.lines.forEach(function (lid) {
        targetLineBadgesEl.appendChild(createLineBadgeEl(lid, 'is-prompt'));
      });
    }

    function clearLineCardStates() {
      Object.keys(lineCardNodes).forEach(function (id) {
        lineCardNodes[id].classList.remove('is-wrong', 'is-correct', 'is-hint');
      });
    }

    function renderCurrentQuestion(shouldSpeak) {
      const snap = engine.getSnapshot();
      const station = snap.currentStation;
      if (!station) return;

      targetNameEl.textContent = station.name;
      if (targetSuffixEl) {
        targetSuffixEl.hidden = station.name.endsWith('站');
      }
      targetNameEl.classList.toggle('is-long', station.name.length >= 6);
      targetNameEl.classList.toggle('is-medium', station.name.length === 5);
      targetNameEl.classList.remove('pop-in');
      void targetNameEl.offsetWidth;
      targetNameEl.classList.add('pop-in');

      renderTargetLineBadges(station);

      mapController.clearTransientStates();
      clearLineCardStates();
      updateLineTabStates([]);
      if (activeLineView === 'all') {
        mapController.focusStation(station.id);
      }

      const lineNamesText = station.lines.map(function (lid) {
        const line = Data.getLineById(lid);
        return line ? line.name : String(lid);
      }).join(' / ');
      setFeedback('idle', '请找找 ' + lineNamesText + ' 上的「' + Data.formatStationTitle(station) + '」。图上先看这一站附近，字比较大');

      slotLedPrint.classList.remove('is-printing', 'is-ready');
      slotStatusText.textContent = '找对上海地铁车站后，单程票就会从这里吐出来';
      slotStubPreview.classList.remove('is-peeking');

      walletCountEl.textContent = String(snap.totalTickets);
      renderProgressDots(snap);

      if (shouldSpeak) {
        speakPrompt(station);
      }
    }

    function triggerHintDisplay(station, fromButton) {
      if (!station) return;
      updateLineTabStates(station.lines);

      if (activeLineView === 'all') {
        mapController.showHint(station.id, true);
      } else if (lineCardNodes[station.id]) {
        clearLineCardStates();
        const card = lineCardNodes[station.id];
        card.classList.add('is-hint');
        if (typeof card.scrollIntoView === 'function') {
          card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      } else {
        // 当前在别的线路视图里，自动切到目标站所在第一条线路并高亮
        const primaryLineId = station.lines[0];
        switchMapView(primaryLineId);
        if (lineCardNodes[station.id]) {
          lineCardNodes[station.id].classList.add('is-hint');
          if (typeof lineCardNodes[station.id].scrollIntoView === 'function') {
            lineCardNodes[station.id].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        }
      }

      if (fromButton) {
        const hintLine = Data.getLineById(station.lines[0]);
        const lineHint = hintLine ? hintLine.name : String(station.lines[0]);
        setFeedback('idle', '发光的地方就是 ' + lineHint + ' 的「' + Data.formatStationTitle(station) + '」哦，快点一点它吧！');
        speakPrompt(station, '发光的地方在' + lineHint + '，去' + Data.formatSpokenTitle(station));
      }
    }

    function spawnConfetti(isMilestone) {
      confettiLayer.innerHTML = '';
      const colors = ['#E3002B', '#82BF25', '#FCD600', '#461D84', '#0094D8', '#87CAED', '#C6AFD4'];
      const count = isMilestone ? 38 : 22;
      for (let i = 0; i < count; i++) {
        const piece = document.createElement('span');
        piece.className = 'confetti-piece';
        const left = 10 + Math.random() * 80;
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
      const stampMeta = Data.getStampMeta(station);

      // 1. 底部取票口灯闪烁 + 露出车票纸头
      const stationTitle = Data.formatStationTitle(station);
      slotLedPrint.classList.remove('is-ready');
      slotLedPrint.classList.add('is-printing');
      slotStatusText.textContent = '正在出票：「' + stationTitle + '」…';
      slotStubPreview.textContent = stationTitle;
      slotStubPreview.classList.add('is-peeking');

      // 2. 填充上海地铁单程票票面
      ticketHeaderBand.style.background = buildTicketHeaderBg(station.lines);
      // 3 号线黄底单线时使用深色标题字提高对比度
      const firstLine = Data.getLineById(station.lines[0]);
      const singleLight = station.lines.length === 1 && firstLine && firstLine.textColor !== '#FFFFFF';
      ticketHeaderBand.classList.toggle('is-light-band', singleLight);

      ticketSerialEl.textContent = ticket.serialText;
      ticketStationNameEl.textContent = stationTitle;
      ticketStationNameEl.classList.toggle('is-long', stationTitle.length >= 6);

      ticketLinePillsEl.innerHTML = '';
      station.lines.forEach(function (lid) {
        ticketLinePillsEl.appendChild(createLineBadgeEl(lid, 'is-ticket'));
      });
      ticketLineTagEl.textContent = ticket.lineLabel;

      ticketStampEl.innerHTML = stampMeta.svg;
      ticketStampEl.style.backgroundColor = stampMeta.bg;
      ticketStampEl.style.borderColor = stampMeta.accent;

      if (result.isMilestone) {
        ticketMilestoneNote.textContent = '太棒啦！已经收集了 ' + result.totalTickets + ' 张上海地铁单程票！';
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
        slotStatusText.textContent = '上海地铁单程票吐出来啦！请收好车票';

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

        const spokenTitle = Data.formatSpokenTitle(station);
        const praise = result.isMilestone
          ? '太棒啦！去' + spokenTitle + '的车票出来啦，你已经收集了' + result.totalTickets + '张上海地铁车票！'
          : '答对啦！这是去' + spokenTitle + '的上海地铁车票！';
        speakPrompt(station, praise);
      }, 360);
    }

    function handleStationSelect(stationId) {
      const result = engine.selectStation(stationId);
      if (result.status === 'ignored') return;

      if (result.status === 'wrong') {
        audio.playGentleRetry();
        if (activeLineView === 'all') {
          mapController.showWrongFeedback(result.tapped.id);
        } else if (lineCardNodes[result.tapped.id]) {
          const card = lineCardNodes[result.tapped.id];
          card.classList.remove('is-wrong');
          void card.offsetWidth;
          card.classList.add('is-wrong');
          setTimeout(function () { card.classList.remove('is-wrong'); }, 650);
        }

        const gentleMsg = '这里是「' + Data.formatStationTitle(result.tapped) + '」哦，我们再找找「' + Data.formatStationTitle(result.target) + '」吧！';
        setFeedback('gentle', gentleMsg);

        if (result.hintVisible) {
          triggerHintDisplay(result.target, false);
        }

        speakPrompt(
          result.target,
          '这里是' + Data.formatSpokenTitle(result.tapped) + '，再找找' + Data.formatSpokenTitle(result.target) + '吧'
        );
        return;
      }

      if (result.status === 'correct') {
        if (window.MetroAnalytics && MetroAnalytics.questionCompleted) {
          MetroAnalytics.questionCompleted(engine.getSnapshot().poolMode);
        }
        audio.playMetroChime();
        mapController.showCorrectFeedback(result.target.id);
        if (lineCardNodes[result.target.id]) {
          clearLineCardStates();
          lineCardNodes[result.target.id].classList.add('is-correct');
        }
        setFeedback('success', '答对啦！正在吐出「' + Data.formatStationTitle(result.target) + '」的上海地铁单程票…');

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
        snap.tickets.slice().reverse().forEach(function (ticket) {
          const station = Data.getStationById(ticket.stationId);
          const stampMeta = Data.getStampMeta(station);
          const card = document.createElement('button');
          card.type = 'button';
          card.className = 'wallet-ticket-card';
          const cardTitle = Data.formatStationTitle(ticket.stationName);
          card.setAttribute('aria-label', '点击听站名：' + cardTitle);

          const top = document.createElement('div');
          const ticketLine = Data.getLineById(ticket.lines[0]);
          const singleLight = ticket.lines.length === 1 && ticketLine && ticketLine.textColor !== '#FFFFFF';
          top.className = 'wallet-ticket-top' + (singleLight ? ' is-light-band' : '');
          top.style.background = buildTicketHeaderBg(ticket.lines);
          top.innerHTML = '<span>' + ticket.serialText + '</span><span>' + ticket.ticketCode + '</span>';

          const body = document.createElement('div');
          body.className = 'wallet-ticket-body';

          const stamp = document.createElement('div');
          stamp.className = 'wallet-ticket-stamp';
          stamp.innerHTML = stampMeta.svg;
          stamp.style.backgroundColor = stampMeta.bg;

          const info = document.createElement('div');
          info.className = 'wallet-ticket-info';
          info.innerHTML =
            '<div class="wallet-ticket-name">' + cardTitle + '</div>' +
            '<div class="wallet-ticket-line">' + ticket.lineLabel + '</div>';

          body.appendChild(stamp);
          body.appendChild(info);
          card.appendChild(top);
          card.appendChild(body);

          card.addEventListener('click', function () {
            audio.playSoftTap();
            if (station) {
              speakPrompt(station, '去' + Data.formatSpokenTitle(station));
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

    function switchPoolMode(mode) {
      const snap = engine.getSnapshot();
      if (snap.poolMode === mode) return;
      audio.playSoftTap();
      poolStarterBtn.classList.toggle('is-active', mode === 'starter');
      poolStarterBtn.setAttribute('aria-pressed', String(mode === 'starter'));
      poolAllBtn.classList.toggle('is-active', mode === 'all');
      poolAllBtn.setAttribute('aria-pressed', String(mode === 'all'));
      engine.setPoolMode(mode);
      renderCurrentQuestion(true);
    }

    // 绑定控制按钮事件
    buildLineSelectorBar();

    backNetworkBtn.addEventListener('click', function () {
      audio.playSoftTap();
      switchMapView('all');
    });

    zoomInBtn.addEventListener('click', function () {
      audio.playSoftTap();
      mapController.zoomIn();
    });
    zoomOutBtn.addEventListener('click', function () {
      audio.playSoftTap();
      mapController.zoomOut();
    });
    zoomResetBtn.addEventListener('click', function () {
      audio.playSoftTap();
      mapController.resetView(true);
    });

    poolStarterBtn.addEventListener('click', function () { switchPoolMode('starter'); });
    poolAllBtn.addEventListener('click', function () { switchPoolMode('all'); });

    speakBtn.addEventListener('click', function () {
      const station = engine.getCurrentStation();
      audio.playSoftTap();
      speakPrompt(station);
    });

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
        triggerHintDisplay(station, true);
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

    document.addEventListener('keydown', function (evt) {
      if (evt.key === 'Escape' && !walletModal.hidden) {
        closeWalletModal();
      }
    });

    // 电源指示灯常亮
    slotLedPower.classList.add('is-on');

    // 渲染首题并尝试自动朗读
    renderCurrentQuestion(true);
    if (window.MetroAnalytics && MetroAnalytics.gameStarted) {
      MetroAnalytics.gameStarted(engine.getSnapshot().poolMode);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
}(typeof globalThis !== 'undefined' ? globalThis : this));
