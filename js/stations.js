(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.MetroGame = root.MetroGame || {};
    root.MetroGame.Data = factory();
  }
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const LINES = {
    red: {
      id: 'red',
      name: '红线',
      badge: '1',
      color: '#E53935',
      softColor: '#FFEBEE',
      darkColor: '#B71C1C',
      pathD: 'M 94 120 L 443 120 Q 465 120 481 136 L 553 208 Q 565 220 577 208 L 649 136 Q 665 120 687 120 L 860 120',
      stationOrder: ['taiyang', 'yueliang', 'xingxing', 'caihong'],
      badgePos: { x: 52, y: 120 }
    },
    blue: {
      id: 'blue',
      name: '蓝线',
      badge: '2',
      color: '#1976D2',
      softColor: '#E3F2FD',
      darkColor: '#0D47A1',
      pathD: 'M 94 320 L 443 320 Q 465 320 481 304 L 553 232 Q 565 220 577 232 L 649 304 Q 665 320 687 320 L 860 320',
      stationOrder: ['pingguo', 'xiangjiao', 'xingxing', 'huoche'],
      badgePos: { x: 52, y: 320 }
    }
  };

  /**
   * 7 个站点（星星为红线、蓝线换乘站）。
   * 注意：线路图上不显示象形图标，确保孩子通过辨认汉字来找站；
   * 图标仅作为答对出票后的车票纪念章展示。
   */
  const STATIONS = [
    {
      id: 'taiyang',
      name: '太阳',
      lines: ['red'],
      isTransfer: false,
      x: 140,
      y: 120,
      labelX: 140,
      labelY: 56,
      labelPos: 'top',
      stampBg: '#FFF4D6',
      stampAccent: '#F59E0B',
      ticketCode: 'R-01',
      stampSvg:
        '<svg viewBox="0 0 64 64" aria-hidden="true">' +
        '<g stroke="#F59E0B" stroke-width="4" stroke-linecap="round">' +
        '<line x1="32" y1="6" x2="32" y2="14"/>' +
        '<line x1="32" y1="50" x2="32" y2="58"/>' +
        '<line x1="6" y1="32" x2="14" y2="32"/>' +
        '<line x1="50" y1="32" x2="58" y2="32"/>' +
        '<line x1="13.6" y1="13.6" x2="19.3" y2="19.3"/>' +
        '<line x1="44.7" y1="44.7" x2="50.4" y2="50.4"/>' +
        '<line x1="50.4" y1="13.6" x2="44.7" y2="19.3"/>' +
        '<line x1="19.3" y1="44.7" x2="13.6" y2="50.4"/>' +
        '</g>' +
        '<circle cx="32" cy="32" r="15" fill="#FBBF24" stroke="#D97706" stroke-width="2.5"/>' +
        '<circle cx="27" cy="29" r="2" fill="#78350F"/>' +
        '<circle cx="37" cy="29" r="2" fill="#78350F"/>' +
        '<path d="M27 35 Q32 40 37 35" fill="none" stroke="#78350F" stroke-width="2.2" stroke-linecap="round"/>' +
        '</svg>'
    },
    {
      id: 'yueliang',
      name: '月亮',
      lines: ['red'],
      isTransfer: false,
      x: 345,
      y: 120,
      labelX: 345,
      labelY: 56,
      labelPos: 'top',
      stampBg: '#EEF2FF',
      stampAccent: '#4F46E5',
      ticketCode: 'R-02',
      stampSvg:
        '<svg viewBox="0 0 64 64" aria-hidden="true">' +
        '<circle cx="32" cy="32" r="24" fill="#E0E7FF"/>' +
        '<path d="M39 14 A19 19 0 1 0 49 44 A15 15 0 1 1 39 14 Z" fill="#FCD34D" stroke="#D97706" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<circle cx="46" cy="21" r="2.6" fill="#6366F1"/>' +
        '<circle cx="51" cy="30" r="1.8" fill="#818CF8"/>' +
        '</svg>'
    },
    {
      id: 'xingxing',
      name: '星星',
      lines: ['red', 'blue'],
      isTransfer: true,
      x: 565,
      y: 220,
      labelX: 690,
      labelY: 220,
      labelPos: 'right',
      stampBg: '#FEF3C7',
      stampAccent: '#D97706',
      ticketCode: 'T-03',
      stampSvg:
        '<svg viewBox="0 0 64 64" aria-hidden="true">' +
        '<polygon points="32,8 39,23 56,25 43,36 47,53 32,45 17,53 21,36 8,25 25,23" fill="#FBBF24" stroke="#B45309" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<circle cx="27" cy="30" r="2" fill="#78350F"/>' +
        '<circle cx="37" cy="30" r="2" fill="#78350F"/>' +
        '<path d="M28 36 Q32 40 36 36" fill="none" stroke="#78350F" stroke-width="2.2" stroke-linecap="round"/>' +
        '</svg>'
    },
    {
      id: 'caihong',
      name: '彩虹',
      lines: ['red'],
      isTransfer: false,
      x: 825,
      y: 120,
      labelX: 825,
      labelY: 56,
      labelPos: 'top',
      stampBg: '#FDF2F8',
      stampAccent: '#EC4899',
      ticketCode: 'R-04',
      stampSvg:
        '<svg viewBox="0 0 64 64" aria-hidden="true">' +
        '<path d="M10 44 A22 22 0 0 1 54 44" fill="none" stroke="#EF4444" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M15 44 A17 17 0 0 1 49 44" fill="none" stroke="#F59E0B" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M20 44 A12 12 0 0 1 44 44" fill="none" stroke="#10B981" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M25 44 A7 7 0 0 1 39 44" fill="none" stroke="#3B82F6" stroke-width="5" stroke-linecap="round"/>' +
        '<ellipse cx="14" cy="46" rx="7" ry="4.5" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.8"/>' +
        '<ellipse cx="50" cy="46" rx="7" ry="4.5" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.8"/>' +
        '</svg>'
    },
    {
      id: 'pingguo',
      name: '苹果',
      lines: ['blue'],
      isTransfer: false,
      x: 140,
      y: 320,
      labelX: 140,
      labelY: 384,
      labelPos: 'bottom',
      stampBg: '#FEE2E2',
      stampAccent: '#DC2626',
      ticketCode: 'B-01',
      stampSvg:
        '<svg viewBox="0 0 64 64" aria-hidden="true">' +
        '<path d="M32 18 C32 11 36 8 40 8" fill="none" stroke="#78350F" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M34 15 C41 11 47 13 47 18 C42 20 37 19 34 15 Z" fill="#22C55E" stroke="#15803D" stroke-width="1.8"/>' +
        '<path d="M32 21 C24 18 14 23 15 35 C16 47 24 55 31 53 C32 52.7 32 52.7 33 53 C40 55 48 47 49 35 C50 23 40 18 32 21 Z" fill="#EF4444" stroke="#B91C1C" stroke-width="2.4"/>' +
        '<path d="M22 29 C21 33 21 37 23 40" fill="none" stroke="#FCA5A5" stroke-width="3" stroke-linecap="round"/>' +
        '</svg>'
    },
    {
      id: 'xiangjiao',
      name: '香蕉',
      lines: ['blue'],
      isTransfer: false,
      x: 345,
      y: 320,
      labelX: 345,
      labelY: 384,
      labelPos: 'bottom',
      stampBg: '#FEF9C3',
      stampAccent: '#CA8A04',
      ticketCode: 'B-02',
      stampSvg:
        '<svg viewBox="0 0 64 64" aria-hidden="true">' +
        '<path d="M46 14 C51 28 45 45 27 51 C20 53 14 51 12 47 C24 44 35 35 39 18 L43 13 Z" fill="#FACC15" stroke="#A16207" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<path d="M43 13 L47 11" stroke="#713F12" stroke-width="3.5" stroke-linecap="round"/>' +
        '<path d="M22 45 C31 41 38 33 41 23" fill="none" stroke="#FEF08A" stroke-width="2.4" stroke-linecap="round"/>' +
        '</svg>'
    },
    {
      id: 'huoche',
      name: '火车',
      lines: ['blue'],
      isTransfer: false,
      x: 825,
      y: 320,
      labelX: 825,
      labelY: 384,
      labelPos: 'bottom',
      stampBg: '#DBEAFE',
      stampAccent: '#1D4ED8',
      ticketCode: 'B-04',
      stampSvg:
        '<svg viewBox="0 0 64 64" aria-hidden="true">' +
        '<rect x="14" y="12" width="36" height="34" rx="8" fill="#2563EB" stroke="#1E3A8A" stroke-width="2.5"/>' +
        '<rect x="20" y="18" width="24" height="14" rx="3" fill="#BFDBFE" stroke="#1E3A8A" stroke-width="2"/>' +
        '<circle cx="23" cy="39" r="3" fill="#FDE047"/>' +
        '<circle cx="41" cy="39" r="3" fill="#FDE047"/>' +
        '<line x1="20" y1="53" x2="25" y2="46" stroke="#1E3A8A" stroke-width="3" stroke-linecap="round"/>' +
        '<line x1="44" y1="53" x2="39" y2="46" stroke="#1E3A8A" stroke-width="3" stroke-linecap="round"/>' +
        '<line x1="15" y1="53" x2="49" y2="53" stroke="#64748B" stroke-width="2.8" stroke-linecap="round"/>' +
        '</svg>'
    }
  ];

  const STATION_MAP = Object.create(null);
  STATIONS.forEach(function (station) {
    STATION_MAP[station.id] = station;
  });

  function getStationById(id) {
    return STATION_MAP[id] || null;
  }

  function getLineLabel(station) {
    if (!station) return '';
    if (station.isTransfer) return '红线 · 蓝线 换乘站';
    const line = LINES[station.lines[0]];
    return line ? line.name : '';
  }

  return {
    LINES: LINES,
    STATIONS: STATIONS,
    STATION_MAP: STATION_MAP,
    getStationById: getStationById,
    getLineLabel: getLineLabel
  };
}));
