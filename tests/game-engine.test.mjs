import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Data = require('../js/stations.js');
const Engine = require('../js/game-engine.js');

test('线路与站点规格校验：红线、蓝线、换乘站及两字汉字站名', () => {
  assert.deepEqual(
    Data.LINES.red.stationOrder.map((id) => Data.getStationById(id).name),
    ['太阳', '月亮', '星星', '彩虹']
  );
  assert.deepEqual(
    Data.LINES.blue.stationOrder.map((id) => Data.getStationById(id).name),
    ['苹果', '香蕉', '星星', '火车']
  );

  assert.equal(Data.STATIONS.length, 7);
  for (const station of Data.STATIONS) {
    assert.match(station.name, /^[\u4e00-\u9fa5]{2}$/, `${station.name} 应为两个常见汉字`);
  }

  const transferStations = Data.STATIONS.filter((s) => s.isTransfer);
  assert.equal(transferStations.length, 1);
  assert.equal(transferStations[0].name, '星星');
  assert.deepEqual(transferStations[0].lines, ['red', 'blue']);
});

test('连续随机出题不立即重复，且覆盖全部 7 个车站', () => {
  let seed = 42;
  const deterministicRng = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  const engine = Engine.createGameEngine({ rng: deterministicRng });
  const seenFirstBag = new Set();
  let prevId = engine.getCurrentStation().id;
  seenFirstBag.add(prevId);

  for (let i = 0; i < 6; i++) {
    const next = engine.nextQuestion();
    assert.notEqual(next.id, prevId, '连续两题不应重复同一站');
    seenFirstBag.add(next.id);
    prevId = next.id;
  }
  assert.equal(seenFirstBag.size, 7, '前 7 题应覆盖全部 7 个车站');

  // 跨袋连续出题也不应立刻重复上一题
  for (let i = 0; i < 15; i++) {
    const next = engine.nextQuestion();
    assert.notEqual(next.id, prevId, '跨轮出题不应连续重复');
    prevId = next.id;
  }
});

test('点错温和提示不惩罚，连续 3 次自动开启柔和提示光环', () => {
  const engine = Engine.createGameEngine({ rng: () => 0.25 });
  const target = engine.getCurrentStation();
  const wrongStation = Data.STATIONS.find((s) => s.id !== target.id);

  const r1 = engine.selectStation(wrongStation.id);
  assert.equal(r1.status, 'wrong');
  assert.equal(r1.tapped.id, wrongStation.id);
  assert.equal(r1.hintVisible, false);
  assert.equal(engine.getSnapshot().totalTickets, 0);

  const r2 = engine.selectStation(wrongStation.id);
  assert.equal(r2.status, 'wrong');
  assert.equal(r2.hintVisible, false);

  const r3 = engine.selectStation(wrongStation.id);
  assert.equal(r3.status, 'wrong');
  assert.equal(r3.hintVisible, true);
  assert.equal(engine.getSnapshot().hintVisible, true);
});

test('点对车站正确出票、票面信息完整且支持连续多轮', () => {
  const engine = Engine.createGameEngine({ rng: () => 0.5 });

  for (let round = 1; round <= 5; round++) {
    const target = engine.getCurrentStation();
    const res = engine.selectStation(target.id);
    assert.equal(res.status, 'correct');
    assert.equal(res.ticket.stationName, target.name);
    assert.equal(res.ticket.serial, round);
    assert.equal(res.totalTickets, round);
    assert.equal(res.isMilestone, round === Engine.ROUND_MILESTONE);

    // 出票期间再次点击地图应被安全忽略
    const ignored = engine.selectStation(target.id);
    assert.equal(ignored.status, 'ignored');

    engine.markTicketReady();
    assert.equal(engine.getSnapshot().phase, 'ticket_ready');
    engine.nextQuestion();
    assert.equal(engine.getSnapshot().phase, 'asking');
  }
});
