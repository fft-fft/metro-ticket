import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Data = require('../js/stations.js');
const Engine = require('../js/game-engine.js');

test('最新上海轨道交通线网：1至18号线、浦江线、磁浮线、市域机场线', () => {
  assert.deepEqual(Data.LINE_ORDER, [
    '1', '2', '3', '4', '5', '6', '7', '8', '9', '10',
    '11', '12', '13', '14', '15', '16', '17', '18',
    'pujiang', 'maglev', 'airport'
  ]);
  assert.equal(Data.STATIONS.length, 417);
  assert.equal(Data.STARTER_STATIONS.length, 30);
  assert.equal(Data.LINES['21'], undefined);
  assert.equal(Data.LINES['22'], undefined);

  assert.equal(Data.LINES['1'].color, '#E3002B');
  assert.equal(Data.LINES['2'].color, '#82BF25');
  assert.equal(Data.LINES['4'].isLoop, true);
  assert.equal(Data.LINES['4'].stationOrder.length, 26);
  assert.equal(Data.LINES['1'].stationOrder.length, 28);
  assert.equal(Data.LINES['2'].stationOrder.length, 31);
  assert.equal(Data.LINES['18'].stationOrder.length, 31);
  assert.equal(Data.LINES.pujiang.stationOrder.length, 6);
  assert.equal(Data.LINES.maglev.stationOrder.length, 2);
  assert.equal(Data.LINES.airport.stationOrder.length, 7);

  const line2 = Data.LINES['2'].stationOrder.map((id) => Data.getStationById(id).name);
  assert.equal(line2[0], '蟠祥路·国家会计学院');
  assert.equal(line2[line2.length - 1], '浦东1号2号航站楼');

  const line18 = Data.LINES['18'].stationOrder.map((id) => Data.getStationById(id).name);
  assert.equal(line18.includes('康文路'), true);
  assert.equal(line18.includes('航头'), true);

  const names = Data.STATIONS.map((s) => s.name);
  assert.equal(names.includes('裕安'), false);
  assert.equal(names.includes('金吉路'), true);

  const peoples = Data.STATIONS.find((s) => s.name === '人民广场');
  assert.deepEqual(peoples.lines, ['1', '2', '8']);
  const disney = Data.STATIONS.find((s) => s.name === '迪士尼');
  assert.deepEqual(disney.lines, ['11']);
  const longyang = Data.STATIONS.find((s) => s.name === '龙阳路');
  assert.equal(longyang.lines.includes('maglev'), true);
  assert.equal(longyang.lines.includes('16'), true);
});

test('站名展示与中文朗读格式：避免「站站」叠词并处理多音字纠音', () => {
  const huoche = Data.STATIONS.find((s) => s.name === '上海火车站');
  const nanzhan = Data.STATIONS.find((s) => s.name === '上海南站');
  const hongqiao = Data.STATIONS.find((s) => s.name === '虹桥火车站');
  const peoples = Data.STATIONS.find((s) => s.name === '人民广场');
  const lujiazui = Data.STATIONS.find((s) => s.name === '陆家嘴');
  const huangpi = Data.STATIONS.find((s) => s.name === '一大会址·黄陂南路');

  assert.equal(Data.formatStationTitle(huoche), '上海火车站');
  assert.equal(Data.formatStationTitle(nanzhan), '上海南站');
  assert.equal(Data.formatStationTitle(hongqiao), '虹桥火车站');
  assert.equal(Data.formatSpokenTitle(huoche), '上海火车站');
  assert.equal(Data.formatSpokenTitle(nanzhan), '上海南站');
  assert.equal(Data.formatSpokenTitle(hongqiao), '虹桥火车站');

  assert.equal(Data.formatStationTitle(peoples), '人民广场站');
  assert.equal(Data.formatStationTitle('陆家嘴'), '陆家嘴站');
  assert.equal(Data.formatSpokenTitle(lujiazui), '陆家嘴站');
  assert.equal(Data.formatSpokenTitle(huangpi), '一大会址，黄皮南路站');
  assert.equal(Data.getLineLabel(Data.STATIONS.find((s) => s.name === '滴水湖')), '16号线');
  assert.equal(Data.getLineLabel(longyangLabel()), '2号线 · 7号线 · 16号线 · 18号线 · 磁浮线 换乘站');
});

function longyangLabel() {
  return Data.STATIONS.find((s) => s.name === '龙阳路');
}

test('全图每站都有站名，启蒙常见站字号不小于普通站', () => {
  assert.equal(Data.STATIONS.length, 417);
  Data.STATIONS.forEach((s) => {
    assert.ok(s.mapName, s.name + ' 应有图上站名');
    assert.ok(s.label && typeof s.label.dx === 'number', s.name + ' 应有站名位置');
    assert.ok(s.fontSize >= 22, s.name + ' 全图站名字号应可读');
  });
  Data.STARTER_STATIONS.forEach((s) => {
    assert.ok(s.fontSize >= 28, s.name + ' 启蒙站字号应加大');
  });
  const ordinary = Data.STATIONS.find((s) => !s.isStarter && !s.isTransfer);
  assert.ok(ordinary.fontSize >= 22);
  assert.ok(Data.STARTER_STATIONS[0].fontSize >= ordinary.fontSize);
});

test('启蒙30站与全网站切换：连续随机出题不重复，且切换保留已收集车票', () => {
  let seed = 42;
  const deterministicRng = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  const engine = Engine.createGameEngine({ rng: deterministicRng, poolMode: 'starter' });
  const seenStarter = new Set();
  let prevId = engine.getCurrentStation().id;
  seenStarter.add(prevId);

  for (let i = 0; i < 29; i++) {
    const next = engine.nextQuestion();
    assert.notEqual(next.id, prevId, '连续两题不应重复同一站');
    assert.equal(next.isStarter, true, '启蒙模式只出启蒙常见站');
    seenStarter.add(next.id);
    prevId = next.id;
  }
  assert.equal(seenStarter.size, 30, '前 30 题应完整覆盖 30 座启蒙常见站');

  const res = engine.selectStation(engine.getCurrentStation().id);
  assert.equal(res.status, 'correct');
  assert.equal(res.ticket.serialText, 'SH-001');

  engine.setPoolMode('all');
  assert.equal(engine.getSnapshot().totalTickets, 1);
  assert.equal(engine.getSnapshot().poolSize, 417);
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

    const ignored = engine.selectStation(target.id);
    assert.equal(ignored.status, 'ignored');

    engine.markTicketReady();
    assert.equal(engine.getSnapshot().phase, 'ticket_ready');
    engine.nextQuestion();
    assert.equal(engine.getSnapshot().phase, 'asking');
  }
});
