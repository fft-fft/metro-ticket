(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    const data = require('./stations.js');
    module.exports = factory(data);
  } else {
    root.MetroGame = root.MetroGame || {};
    root.MetroGame.Engine = factory(root.MetroGame.Data);
  }
}(typeof globalThis !== 'undefined' ? globalThis : this, function (Data) {
  'use strict';

  const ROUND_MILESTONE = 5;
  const HINT_AFTER_WRONG_ATTEMPTS = 3;

  function shuffleIds(ids, rng) {
    const random = typeof rng === 'function' ? rng : Math.random;
    const arr = ids.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function createGameEngine(options) {
    const opts = options || {};
    const rng = typeof opts.rng === 'function' ? opts.rng : Math.random;

    const state = {
      phase: 'asking', // 'asking' | 'dispensing' | 'ticket_ready'
      poolMode: opts.poolMode || 'starter', // 'starter' | 'all' | 'line'
      focusLineId: opts.focusLineId || null,
      bag: [],
      currentStationId: null,
      lastStationId: null,
      wrongAttemptsOnCurrent: 0,
      hintVisible: false,
      tickets: [],
      ticketSerial: 0
    };

    function getActivePoolIds() {
      const stations = Data.getStationsForPool(state.poolMode, state.focusLineId);
      if (stations.length > 0) {
        return stations.map(function (s) { return s.id; });
      }
      return Data.STATIONS.map(function (s) { return s.id; });
    }

    function refillBag(avoidFirstId) {
      const poolIds = getActivePoolIds();
      const fresh = shuffleIds(poolIds, rng);
      if (avoidFirstId && fresh.length > 1 && fresh[0] === avoidFirstId) {
        const swapIdx = 1 + Math.floor(rng() * (fresh.length - 1));
        const tmp = fresh[0];
        fresh[0] = fresh[swapIdx];
        fresh[swapIdx] = tmp;
      }
      state.bag = fresh;
    }

    function nextQuestion() {
      if (state.bag.length === 0) {
        refillBag(state.currentStationId || state.lastStationId);
      }
      const nextId = state.bag.shift();
      state.lastStationId = state.currentStationId;
      state.currentStationId = nextId;
      state.wrongAttemptsOnCurrent = 0;
      state.hintVisible = false;
      state.phase = 'asking';
      return Data.getStationById(nextId);
    }

    function setPoolMode(nextMode, focusLineId) {
      const normalized = (nextMode === 'all' || nextMode === 'line') ? nextMode : 'starter';
      state.poolMode = normalized;
      state.focusLineId = normalized === 'line' ? (focusLineId || null) : null;
      state.bag = [];
      return nextQuestion();
    }

    function getCurrentStation() {
      return Data.getStationById(state.currentStationId);
    }

    function requestHint() {
      if (state.phase !== 'asking') return false;
      state.hintVisible = true;
      return true;
    }

    function selectStation(stationId) {
      if (state.phase !== 'asking') {
        return { status: 'ignored', reason: 'not_asking' };
      }
      const tapped = Data.getStationById(stationId);
      const target = getCurrentStation();
      if (!tapped || !target) {
        return { status: 'ignored', reason: 'invalid_station' };
      }

      if (tapped.id === target.id) {
        state.phase = 'dispensing';
        state.ticketSerial += 1;
        const ticket = {
          serial: state.ticketSerial,
          serialText: 'SH-' + String(state.ticketSerial).padStart(3, '0'),
          stationId: target.id,
          stationName: target.name,
          lines: target.lines.slice(),
          isTransfer: target.isTransfer,
          lineLabel: Data.getLineLabel(target),
          ticketCode: target.ticketCode,
          stamp: target.stamp
        };
        state.tickets.push(ticket);
        const isMilestone = state.tickets.length > 0 && state.tickets.length % ROUND_MILESTONE === 0;
        return {
          status: 'correct',
          target: target,
          ticket: ticket,
          totalTickets: state.tickets.length,
          isMilestone: isMilestone
        };
      }

      state.wrongAttemptsOnCurrent += 1;
      const shouldShowHint = state.wrongAttemptsOnCurrent >= HINT_AFTER_WRONG_ATTEMPTS;
      if (shouldShowHint) {
        state.hintVisible = true;
      }
      return {
        status: 'wrong',
        tapped: tapped,
        target: target,
        wrongAttempts: state.wrongAttemptsOnCurrent,
        hintVisible: state.hintVisible
      };
    }

    function markTicketReady() {
      if (state.phase === 'dispensing') {
        state.phase = 'ticket_ready';
      }
    }

    function getSnapshot() {
      return {
        phase: state.phase,
        poolMode: state.poolMode,
        focusLineId: state.focusLineId,
        poolSize: getActivePoolIds().length,
        currentStation: getCurrentStation(),
        wrongAttemptsOnCurrent: state.wrongAttemptsOnCurrent,
        hintVisible: state.hintVisible,
        tickets: state.tickets.slice(),
        totalTickets: state.tickets.length,
        roundProgress: state.tickets.length % ROUND_MILESTONE,
        roundMilestone: ROUND_MILESTONE
      };
    }

    // 初始化第一题
    nextQuestion();

    return {
      nextQuestion: nextQuestion,
      setPoolMode: setPoolMode,
      getCurrentStation: getCurrentStation,
      selectStation: selectStation,
      requestHint: requestHint,
      markTicketReady: markTicketReady,
      getSnapshot: getSnapshot
    };
  }

  return {
    ROUND_MILESTONE: ROUND_MILESTONE,
    HINT_AFTER_WRONG_ATTEMPTS: HINT_AFTER_WRONG_ATTEMPTS,
    createGameEngine: createGameEngine
  };
}));
