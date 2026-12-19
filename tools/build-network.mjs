/**
 * 根据公开站名、站序和坐标，生成游戏用的上海轨道交通线网数据。
 * 数据来源：OpenMetro cn-shanghai（MPL-2.0）快照，以及磁浮线公开站点。
 * 生成结果是本游戏自己的示意图坐标，不是官方线路图。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA_DIR = path.join(ROOT, 'tools/data/cn-shanghai');
const OUT = path.join(ROOT, 'js/network-data.js');

const MAP = { width: 2200, height: 1180, padX: 56, padY: 46 };
const FONT = { starter: 28, transfer: 24, ordinary: 22 };

const LINE_ORDER = [
  '1', '2', '3', '4', '5', '6', '7', '8', '9', '10',
  '11', '12', '13', '14', '15', '16', '17', '18',
  'pujiang', 'maglev', 'airport'
];

const LINE_META = {
  '1': { name: '1号线', shortName: '1', color: '#E3002B', textColor: '#FFFFFF' },
  '2': { name: '2号线', shortName: '2', color: '#82BF25', textColor: '#FFFFFF' },
  '3': { name: '3号线', shortName: '3', color: '#FCD600', textColor: '#231F20' },
  '4': { name: '4号线', shortName: '4', color: '#461D84', textColor: '#FFFFFF' },
  '5': { name: '5号线', shortName: '5', color: '#944D9A', textColor: '#FFFFFF' },
  '6': { name: '6号线', shortName: '6', color: '#D40068', textColor: '#FFFFFF' },
  '7': { name: '7号线', shortName: '7', color: '#ED6F00', textColor: '#FFFFFF' },
  '8': { name: '8号线', shortName: '8', color: '#0094D8', textColor: '#FFFFFF' },
  '9': { name: '9号线', shortName: '9', color: '#87CAED', textColor: '#10344E' },
  '10': { name: '10号线', shortName: '10', color: '#C6AFD4', textColor: '#2E1E3F' },
  '11': { name: '11号线', shortName: '11', color: '#871C2B', textColor: '#FFFFFF' },
  '12': { name: '12号线', shortName: '12', color: '#007A60', textColor: '#FFFFFF' },
  '13': { name: '13号线', shortName: '13', color: '#E999C0', textColor: '#3B1D2C' },
  '14': { name: '14号线', shortName: '14', color: '#616020', textColor: '#FFFFFF' },
  '15': { name: '15号线', shortName: '15', color: '#C8B38E', textColor: '#3A2E1C' },
  '16': { name: '16号线', shortName: '16', color: '#98D1C0', textColor: '#16352C' },
  '17': { name: '17号线', shortName: '17', color: '#BB796F', textColor: '#FFFFFF' },
  '18': { name: '18号线', shortName: '18', color: '#C09453', textColor: '#FFFFFF' },
  pujiang: { name: '浦江线', shortName: '浦江', color: '#B5B6B6', textColor: '#1F2933' },
  maglev: { name: '磁浮线', shortName: '磁浮', color: '#E87722', textColor: '#FFFFFF' },
  airport: { name: '市域机场线', shortName: '机场', color: '#3E7C98', textColor: '#FFFFFF' }
};

const OPENMETRO_LINE_ID = {
  'cn-shanghai-line-1': '1',
  'cn-shanghai-line-2': '2',
  'cn-shanghai-line-3': '3',
  'cn-shanghai-line-4': '4',
  'cn-shanghai-line-5': '5',
  'cn-shanghai-line-6': '6',
  'cn-shanghai-line-7': '7',
  'cn-shanghai-line-8': '8',
  'cn-shanghai-line-9': '9',
  'cn-shanghai-line-10': '10',
  'cn-shanghai-line-11': '11',
  'cn-shanghai-line-12': '12',
  'cn-shanghai-line-13': '13',
  'cn-shanghai-line-14': '14',
  'cn-shanghai-line-15': '15',
  'cn-shanghai-line-16': '16',
  'cn-shanghai-line-17': '17',
  'cn-shanghai-line-18': '18',
  'cn-shanghai-line-41': 'pujiang',
  'cn-shanghai-line-51': 'airport'
};

const STARTER_NAMES = [
  '人民广场', '陆家嘴', '豫园', '上海动物园', '上海科技馆', '世纪公园',
  '中山公园', '静安寺', '上海火车站', '虹桥火车站', '徐家汇', '上海南站',
  '南京东路', '南京西路', '世纪大道', '龙阳路', '迪士尼', '莘庄',
  '五角场', '虹口足球场', '中华艺术宫', '东方体育中心', '上海图书馆',
  '交通大学', '同济大学', '滴水湖', '上海松江站', '浦东1号2号航站楼',
  '国家会展中心', '上海国际旅游度假区'
];

const SPOKEN_FIX = {
  '一大会址·黄陂南路': '一大会址，黄皮南路',
  '一大会址·新天地': '一大会址，新天地',
  '蟠祥路·国家会计学院': '蟠祥路，国家会计学院',
  '上海松江站': '上海松江站'
};

const HUANGPU = [
  [121.50, 31.00], [121.49, 31.08], [121.50, 31.16], [121.50, 31.20],
  [121.49, 31.23], [121.50, 31.24], [121.52, 31.25], [121.55, 31.25],
  [121.58, 31.27], [121.62, 31.32], [121.70, 31.38]
];

const SUZHOU = [
  [121.35, 31.27], [121.40, 31.26], [121.43, 31.25], [121.46, 31.24],
  [121.48, 31.24], [121.50, 31.245]
];

function readJson(name) {
  return JSON.parse(fs.readFileSync(path.join(DATA_DIR, name), 'utf8'));
}

function slugFromOpenMetroId(id) {
  return String(id).replace(/^cn-shanghai-/, '').replace(/-/g, '_');
}

function hexToSoft(hex) {
  const n = hex.replace('#', '');
  const r = parseInt(n.slice(0, 2), 16);
  const g = parseInt(n.slice(2, 4), 16);
  const b = parseInt(n.slice(4, 6), 16);
  const mix = (c) => Math.round(c + (255 - c) * 0.82);
  return '#' + [mix(r), mix(g), mix(b)].map((c) => c.toString(16).padStart(2, '0')).join('').toUpperCase();
}

function stampFor(name) {
  if (/动物园/.test(name)) return 'zoo';
  if (/图书馆/.test(name)) return 'library';
  if (/大学|学院/.test(name)) return 'university';
  if (/航站楼|机场/.test(name)) return 'airport';
  if (/科技馆/.test(name)) return 'science';
  if (/艺术宫|博物馆/.test(name)) return 'art';
  if (/桥/.test(name)) return 'bridge';
  if (/体育/.test(name)) return 'stadium';
  if (/公园/.test(name)) return 'park';
  if (/豫园|静安寺|老西门|小南门/.test(name)) return 'garden';
  if (/广场|大道|天地/.test(name)) return 'square';
  if (/火车站|南站|松江站|上海西站/.test(name)) return 'train';
  if (/迪士尼|豫园|外滩|陆家嘴/.test(name)) return 'landmark';
  if (/陆家嘴/.test(name)) return 'pearl';
  return 'metro';
}

function displayLinesFor(name) {
  if (name.includes('·')) {
    const parts = name.split('·');
    return [parts[0] + '·', parts.slice(1).join('·')];
  }
  if (name.length >= 7) {
    const mid = Math.ceil(name.length / 2);
    return [name.slice(0, mid), name.slice(mid)];
  }
  return [name];
}

function estimateBox(station, fontSize) {
  const lines = station.displayLines || [station.mapName];
  let maxW = 0;
  lines.forEach((txt) => {
    let w = 0;
    for (const ch of txt) w += /[\u4e00-\u9fa5]/.test(ch) ? fontSize * 1.02 : fontSize * 0.62;
    if (w > maxW) maxW = w;
  });
  const h = lines.length * fontSize * 1.18;
  const cx = station.x + station.label.dx;
  const cy = station.y + station.label.dy + (lines.length > 1 ? fontSize * 0.45 : 0);
  let x1 = cx - maxW / 2;
  if (station.label.anchor === 'start') x1 = cx;
  else if (station.label.anchor === 'end') x1 = cx - maxW;
  return { x1: x1 - 4, y1: cy - h / 2 - 3, x2: x1 + maxW + 4, y2: cy + h / 2 + 3 };
}

function overlaps(a, b, pad) {
  return a.x1 - pad < b.x2 && a.x2 + pad > b.x1 && a.y1 - pad < b.y2 && a.y2 + pad > b.y1;
}

function fontFor(station) {
  if (station.isStarter) return FONT.starter;
  if (station.isTransfer) return FONT.transfer;
  return FONT.ordinary;
}

function labelCandidates(fontSize) {
  const rings = [0.92, 1.28, 1.72, 2.2, 2.75, 3.35].map((k) => Math.round(fontSize * k));
  const angles = [-90, -55, -125, -25, -155, 0, 180, 25, 155, 55, 125, 90];
  const out = [];
  rings.forEach((dist) => {
    angles.forEach((deg) => {
      const rad = (deg * Math.PI) / 180;
      const dx = Math.round(Math.cos(rad) * dist);
      const dy = Math.round(Math.sin(rad) * dist);
      let anchor = 'middle';
      if (dx > dist * 0.35) anchor = 'start';
      else if (dx < -dist * 0.35) anchor = 'end';
      out.push({ dx, dy, anchor });
    });
  });
  return out;
}

function overlapArea(a, b, pad) {
  const x1 = Math.max(a.x1 - pad, b.x1 - pad);
  const y1 = Math.max(a.y1 - pad, b.y1 - pad);
  const x2 = Math.min(a.x2 + pad, b.x2 + pad);
  const y2 = Math.min(a.y2 + pad, b.y2 + pad);
  if (x2 <= x1 || y2 <= y1) return 0;
  return (x2 - x1) * (y2 - y1);
}

function boxHitsSegment(box, a, b) {
  for (let t = 0; t <= 1; t += 0.2) {
    const x = a.x + (b.x - a.x) * t;
    const y = a.y + (b.y - a.y) * t;
    if (x >= box.x1 && x <= box.x2 && y >= box.y1 && y <= box.y2) return true;
  }
  return false;
}

function scoreLabel(station, fontSize, placed, stations, segments) {
  const box = estimateBox(station, fontSize);
  let score = 0;
  if (box.x1 < 10 || box.y1 < 10 || box.x2 > MAP.width - 10 || box.y2 > MAP.height - 10) score += 120;
  const lx = (box.x1 + box.x2) / 2 - station.x;
  const ly = (box.y1 + box.y2) / 2 - station.y;
  const track = station.trackAngle || 0;
  const along = Math.abs(lx * Math.cos(track) + ly * Math.sin(track));
  const perp = Math.abs(-lx * Math.sin(track) + ly * Math.cos(track));
  if (along > perp * 0.92) score += 11;
  placed.forEach((other) => {
    const area = overlapArea(box, other.box, 3);
    if (area > 0) score += 18 + area * 0.08;
  });
  stations.forEach((other) => {
    if (other.id === station.id) return;
    const dx = other.x - station.x;
    const dy = other.y - station.y;
    if (dx * dx + dy * dy > 90 * 90) return;
    const r = other.isTransfer ? 12 : 9;
    const dot = { x1: other.x - r, y1: other.y - r, x2: other.x + r, y2: other.y + r };
    const area = overlapArea(box, dot, 1);
    if (area > 0) score += 10 + area * 0.05;
  });
  (segments || []).forEach((seg) => {
    const mx = (seg.a.x + seg.b.x) / 2;
    const my = (seg.a.y + seg.b.y) / 2;
    if (Math.hypot(mx - station.x, my - station.y) > 120) return;
    if (boxHitsSegment(box, seg.a, seg.b)) score += 16;
  });
  const own = { x1: station.x - 8, y1: station.y - 8, x2: station.x + 8, y2: station.y + 8 };
  if (overlapArea(box, own, 1) > 0) score += 24;
  const dist = Math.hypot(station.label.dx, station.label.dy);
  if (dist > fontSize * 2.6) score += 6;
  return score;
}

function neighborCrowding(station, stations) {
  let n = 0;
  stations.forEach((other) => {
    if (other.id === station.id) return;
    if (Math.hypot(other.x - station.x, other.y - station.y) < 78) n += 1;
  });
  return n;
}

function collectSegments(stations, lines) {
  const byId = Object.fromEntries(stations.map((s) => [s.id, s]));
  const segs = [];
  Object.keys(lines || {}).forEach((lineId) => {
    (lines[lineId].paths || []).forEach((pathIds) => {
      for (let i = 1; i < pathIds.length; i++) {
        const a = byId[pathIds[i - 1]];
        const b = byId[pathIds[i]];
        if (a && b) segs.push({ a, b });
      }
    });
  });
  return segs;
}

function placeLabels(stations, lines) {
  const segments = collectSegments(stations, lines);
  stations.forEach((station) => {
    station.fontSize = fontFor(station);
  });

  const ordered = stations.slice().sort((a, b) => {
    const crowd = neighborCrowding(b, stations) - neighborCrowding(a, stations);
    if (crowd) return crowd;
    const pa = (a.isStarter ? 3 : 0) + (a.isTransfer ? 2 : 0) + (a.mapName || a.name).length * 0.2;
    const pb = (b.isStarter ? 3 : 0) + (b.isTransfer ? 2 : 0) + (b.mapName || b.name).length * 0.2;
    return pb - pa;
  });

  const placed = [];
  ordered.forEach((station) => {
    const fontSize = station.fontSize;
    const candidates = labelCandidates(fontSize);
    let best = candidates[0];
    let bestScore = Infinity;
    candidates.forEach((cand) => {
      station.label = cand;
      const score = scoreLabel(station, fontSize, placed, stations, segments);
      if (score < bestScore) {
        bestScore = score;
        best = cand;
      }
    });
    station.label = { dx: best.dx, dy: best.dy, anchor: best.anchor };
    placed.push({ station, box: estimateBox(station, fontSize) });
  });

  for (let iter = 0; iter < 14; iter++) {
    let moved = false;
    for (let i = 0; i < stations.length; i++) {
      const mover = stations[i];
      const others = stations.filter((s) => s.id !== mover.id);
      const before = JSON.stringify(mover.label);
      let best = mover.label;
      let bestScore = Infinity;
      labelCandidates(mover.fontSize).forEach((cand) => {
        mover.label = cand;
        const box = estimateBox(mover, mover.fontSize);
        let score = 0;
        if (box.x1 < 10 || box.y1 < 10 || box.x2 > MAP.width - 10 || box.y2 > MAP.height - 10) score += 80;
        others.forEach((other) => {
          const area = overlapArea(box, estimateBox(other, other.fontSize), 2);
          if (area > 0) score += 14 + area * 0.07;
        });
        segments.forEach((seg) => {
          const mx = (seg.a.x + seg.b.x) / 2;
          const my = (seg.a.y + seg.b.y) / 2;
          if (Math.hypot(mx - mover.x, my - mover.y) > 120) return;
          if (boxHitsSegment(box, seg.a, seg.b)) score += 12;
        });
        if (score < bestScore) {
          bestScore = score;
          best = cand;
        }
      });
      mover.label = { dx: best.dx, dy: best.dy, anchor: best.anchor };
      if (JSON.stringify(mover.label) !== before) moved = true;
    }
    if (!moved) break;
  }
}

function expandDowntown(stations, riverPoints) {
  const center = stations.find((s) => s.name === '人民广场');
  if (!center) return;
  const cx = center.x;
  const cy = center.y;
  const warp = (point) => {
    const dx = point.x - cx;
    const dy = point.y - cy;
    const r = Math.hypot(dx, dy);
    const t = Math.exp(-Math.pow(r / 820, 2));
    const k = 1 + 2.35 * t;
    point.x = cx + dx * k;
    point.y = cy + dy * k;
  };
  stations.forEach(warp);
  riverPoints.forEach(warp);
}

function separateStations(stations, minDist, iterations) {
  for (let n = 0; n < iterations; n++) {
    let moved = false;
    for (let i = 0; i < stations.length; i++) {
      for (let j = i + 1; j < stations.length; j++) {
        const a = stations[i];
        const b = stations[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let d = Math.hypot(dx, dy);
        if (d >= minDist) continue;
        if (d < 0.01) {
          dx = ((i * 17 + j * 13) % 9) - 4;
          dy = ((i * 11 + j * 7) % 9) - 4;
          d = Math.hypot(dx, dy) || 1;
        }
        const push = ((minDist - d) / 2) * 0.62;
        const ux = dx / d;
        const uy = dy / d;
        a.x -= ux * push;
        a.y -= uy * push;
        b.x += ux * push;
        b.y += uy * push;
        moved = true;
      }
    }
    stations.forEach((s) => {
      s.x = Math.max(MAP.padX, Math.min(MAP.width - MAP.padX, s.x));
      s.y = Math.max(MAP.padY, Math.min(MAP.height - MAP.padY, s.y));
    });
    if (!moved) break;
  }
  stations.forEach((s) => {
    s.x = Number(s.x.toFixed(1));
    s.y = Number(s.y.toFixed(1));
  });
}

function stretchToFill(stations, riverPoints) {
  const points = stations.concat(riverPoints);
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const innerW = MAP.width - MAP.padX * 2;
  const innerH = MAP.height - MAP.padY * 2;
  const sx = innerW / Math.max(1, maxX - minX);
  const sy = innerH / Math.max(1, maxY - minY);
  const fit = (point) => {
    point.x = Number((MAP.padX + (point.x - minX) * sx).toFixed(1));
    point.y = Number((MAP.padY + (point.y - minY) * sy).toFixed(1));
  };
  stations.forEach(fit);
  riverPoints.forEach(fit);
}

function attachTrackAngles(stations, lines) {
  const byId = Object.fromEntries(stations.map((s) => [s.id, s]));
  const neigh = Object.fromEntries(stations.map((s) => [s.id, []]));
  Object.keys(lines).forEach((lineId) => {
    (lines[lineId].paths || []).forEach((pathIds) => {
      for (let i = 0; i < pathIds.length; i++) {
        if (i > 0) neigh[pathIds[i]].push(pathIds[i - 1]);
        if (i < pathIds.length - 1) neigh[pathIds[i]].push(pathIds[i + 1]);
      }
    });
  });
  stations.forEach((st) => {
    const ns = [...new Set(neigh[st.id])].map((id) => byId[id]).filter(Boolean);
    let vx = 0;
    let vy = 0;
    if (ns.length >= 2) {
      vx = ns[1].x - ns[0].x;
      vy = ns[1].y - ns[0].y;
    } else if (ns.length === 1) {
      vx = ns[0].x - st.x;
      vy = ns[0].y - st.y;
    }
    st.trackAngle = Math.atan2(vy, vx);
  });
}

function fitToCanvas(stations, riverPoints) {
  const points = stations.concat(riverPoints);
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const innerW = MAP.width - MAP.padX * 2;
  const innerH = MAP.height - MAP.padY * 2;
  const scale = Math.min(innerW / Math.max(1, maxX - minX), innerH / Math.max(1, maxY - minY));
  const usedW = (maxX - minX) * scale;
  const usedH = (maxY - minY) * scale;
  const ox = MAP.padX + (innerW - usedW) / 2;
  const oy = MAP.padY + (innerH - usedH) / 2;
  const fit = (point) => {
    point.x = Number((ox + (point.x - minX) * scale).toFixed(1));
    point.y = Number((oy + (point.y - minY) * scale).toFixed(1));
  };
  stations.forEach(fit);
  riverPoints.forEach(fit);
}

function projectFactory(stations) {
  const lons = stations.map((s) => s.lon);
  const lats = stations.map((s) => s.lat);
  const minLon = Math.min(...lons);
  const maxLon = Math.max(...lons);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const midLat = (minLat + maxLat) / 2;
  const kx = Math.cos((midLat * Math.PI) / 180);
  const geoW = (maxLon - minLon) * kx;
  const geoH = maxLat - minLat;
  const innerW = MAP.width - MAP.padX * 2;
  const innerH = MAP.height - MAP.padY * 2;
  const scale = Math.min(innerW / geoW, innerH / geoH);
  const usedW = geoW * scale;
  const usedH = geoH * scale;
  const ox = MAP.padX + (innerW - usedW) / 2;
  const oy = MAP.padY + (innerH - usedH) / 2;
  return function project(lon, lat) {
    return {
      x: Number((ox + (lon - minLon) * kx * scale).toFixed(1)),
      y: Number((oy + (maxLat - lat) * scale).toFixed(1))
    };
  };
}

function pathD(points) {
  return points.map((p, i) => (i === 0 ? 'M ' : 'L ') + p.x + ' ' + p.y).join(' ');
}

function main() {
  const lineRecords = readJson('lines.json').records;
  const stationRecords = readJson('stations.json').records;
  const stopRecords = readJson('stops.json').records;
  const patternRecords = readJson('patterns.json').records;
  const generatedAt = readJson('lines.json').generated_at;

  const lineByOpenId = Object.fromEntries(lineRecords.map((r) => [r.id, r]));
  const stationByOpenId = Object.fromEntries(stationRecords.map((r) => [r.id, r]));
  const stopByOpenId = Object.fromEntries(stopRecords.map((r) => [r.id, r]));

  const stations = stationRecords.map((raw) => ({
    openId: raw.id,
    id: slugFromOpenMetroId(raw.id),
    name: raw.name,
    lon: raw.location.lon,
    lat: raw.location.lat,
    lines: []
  }));
  const stationById = Object.fromEntries(stations.map((s) => [s.id, s]));
  const idByOpen = Object.fromEntries(stations.map((s) => [s.openId, s.id]));

  const lines = {};
  LINE_ORDER.forEach((id) => {
    const meta = LINE_META[id];
    lines[id] = {
      id,
      name: meta.name,
      shortName: meta.shortName,
      color: meta.color,
      textColor: meta.textColor,
      softColor: hexToSoft(meta.color),
      isLoop: id === '4',
      summary: '',
      stationOrder: [],
      paths: []
    };
  });

  const orderedPatterns = patternRecords.slice().sort((a, b) => {
    const aMain = a.id.endsWith('-pattern-main') ? 0 : 1;
    const bMain = b.id.endsWith('-pattern-main') ? 0 : 1;
    return aMain - bMain;
  });

  orderedPatterns.forEach((pattern) => {
    const lineId = OPENMETRO_LINE_ID[pattern.line_id];
    if (!lineId) throw new Error('unknown line ' + pattern.line_id);
    const ids = pattern.stop_ids.map((stopId) => {
      const stop = stopByOpenId[stopId];
      return idByOpen[stop.station_id];
    });
    lines[lineId].paths.push(ids);
    ids.forEach((sid) => {
      if (!lines[lineId].stationOrder.includes(sid)) lines[lineId].stationOrder.push(sid);
      if (!stationById[sid].lines.includes(lineId)) stationById[sid].lines.push(lineId);
    });
  });

  const longyang = stations.find((s) => s.name === '龙阳路');
  const pudongAir = stations.find((s) => s.name === '浦东1号2号航站楼');
  if (!longyang || !pudongAir) throw new Error('maglev endpoints missing');
  lines.maglev.paths = [[longyang.id, pudongAir.id]];
  lines.maglev.stationOrder = [longyang.id, pudongAir.id];
  [longyang, pudongAir].forEach((st) => {
    if (!st.lines.includes('maglev')) st.lines.push('maglev');
  });

  LINE_ORDER.forEach((id) => {
    const line = lines[id];
    const first = stationById[line.paths[0][0]];
    const last = stationById[line.paths[0][line.paths[0].length - 1]];
    if (line.isLoop) {
      line.summary = '环线 · ' + line.stationOrder.length + ' 站';
    } else if (line.paths.length > 1) {
      const ends = line.paths.map((pathIds) => stationById[pathIds[pathIds.length - 1]].name);
      line.summary = first.name + ' ↔ ' + ends.join(' / ');
    } else {
      line.summary = first.name + ' ↔ ' + last.name;
    }
  });

  stations.forEach((st) => {
    st.lines.sort((a, b) => LINE_ORDER.indexOf(a) - LINE_ORDER.indexOf(b));
  });

  const nameCount = {};
  stations.forEach((s) => {
    nameCount[s.name] = (nameCount[s.name] || 0) + 1;
  });

  const starterSet = new Set(STARTER_NAMES);
  const missingStarter = STARTER_NAMES.filter((n) => !stations.some((s) => s.name === n));
  if (missingStarter.length) throw new Error('missing starter: ' + missingStarter.join(','));

  const project = projectFactory(stations);
  stations.forEach((s) => {
    const p = project(s.lon, s.lat);
    s.x = p.x;
    s.y = p.y;
    s.isTransfer = s.lines.length > 1;
    s.isStarter = starterSet.has(s.name);
    s.mapName = nameCount[s.name] > 1 ? s.name + '（' + s.lines.map((id) => LINE_META[id].shortName).join('/') + '）' : s.name;
    s.displayLines = displayLinesFor(s.mapName);
    s.spokenName = SPOKEN_FIX[s.name] || s.name;
    s.stamp = stampFor(s.name);
    s.label = { dx: 0, dy: -36, anchor: 'middle' };
  });

  const huangpuPts = HUANGPU.map(([lon, lat]) => project(lon, lat));
  const suzhouPts = SUZHOU.map(([lon, lat]) => project(lon, lat));
  expandDowntown(stations, huangpuPts.concat(suzhouPts));
  fitToCanvas(stations, huangpuPts.concat(suzhouPts));
  stretchToFill(stations, huangpuPts.concat(suzhouPts));
  separateStations(stations, 28, 48);
  attachTrackAngles(stations, lines);
  placeLabels(stations, lines);

  let overlapPairs = 0;
  for (let i = 0; i < stations.length; i++) {
    for (let j = i + 1; j < stations.length; j++) {
      if (overlaps(estimateBox(stations[i], stations[i].fontSize), estimateBox(stations[j], stations[j].fontSize), 1)) {
        overlapPairs += 1;
      }
    }
  }
  console.log('label overlap pairs', overlapPairs);

  const rivers = {
    huangpu: pathD(huangpuPts),
    suzhou: pathD(suzhouPts)
  };

  const payloadStations = stations
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name, 'zh'))
    .map((s) => ({
      id: s.id,
      name: s.name,
      mapName: s.mapName,
      displayLines: s.displayLines,
      spokenName: s.spokenName,
      lines: s.lines,
      isTransfer: s.isTransfer,
      isStarter: s.isStarter,
      x: s.x,
      y: s.y,
      label: s.label,
      fontSize: s.fontSize,
      stamp: s.stamp
    }));

  const payload = {
    source: 'OpenMetro cn-shanghai ' + generatedAt + '；磁浮线按公开站点补画。示意图由本游戏按坐标自行绘制，不是官方线路图。',
    asOf: '2026-12-19',
    MAP_VIEWBOX: { width: MAP.width, height: MAP.height },
    LINE_ORDER,
    LINES: lines,
    STATIONS: payloadStations,
    RIVERS: rivers
  };

  const banner =
    '/* 上海轨道交通线网示意数据。站名、站序和坐标来自公开资料，图由本游戏自己绘制。\n' +
    ' * 截至 2026-12-19：1 至 18 号线、浦江线、磁浮线、市域机场线。21、22 号线尚未开通，未画入。\n' +
    ' * OpenMetro 数据采用 MPL-2.0：https://github.com/Naptie/openmetro\n' +
    ' */\n';

  const body =
    '(function (root, factory) {\n' +
    '  if (typeof module === \'object\' && module.exports) {\n' +
    '    module.exports = factory();\n' +
    '  } else {\n' +
    '    root.MetroGame = root.MetroGame || {};\n' +
    '    root.MetroGame.Network = factory();\n' +
    '  }\n' +
    '}(typeof globalThis !== \'undefined\' ? globalThis : this, function () {\n' +
    '  \'use strict\';\n' +
    '  return ' + JSON.stringify(payload, null, 2) + ';\n' +
    '}));\n';

  fs.writeFileSync(OUT, banner + body);
  console.log('wrote', OUT);
  console.log('stations', payloadStations.length, 'starters', payloadStations.filter((s) => s.isStarter).length);
  LINE_ORDER.forEach((id) => {
    console.log(id, lines[id].name, lines[id].stationOrder.length, lines[id].summary);
  });
}

main();
