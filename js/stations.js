(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./network-data.js'));
  } else {
    root.MetroGame = root.MetroGame || {};
    root.MetroGame.Data = factory(root.MetroGame.Network);
  }
}(typeof globalThis !== 'undefined' ? globalThis : this, function (Network) {
  'use strict';

  const MAP_VIEWBOX = Network.MAP_VIEWBOX;
  const LINE_ORDER = Network.LINE_ORDER;
  const LINES = Network.LINES;
  const RIVERS = Network.RIVERS;
  const SHARED_3_4_IDS = [];

  const STAMP_THEMES = {
    pearl: {
      bg: '#E0F2FE',
      accent: '#0284C7',
      svg:
        '<svg viewBox="0 0 64 64" aria-hidden="true">' +
        '<line x1="32" y1="6" x2="32" y2="56" stroke="#0369A1" stroke-width="3" stroke-linecap="round"/>' +
        '<line x1="21" y1="56" x2="32" y2="38" stroke="#0369A1" stroke-width="3" stroke-linecap="round"/>' +
        '<line x1="43" y1="56" x2="32" y2="38" stroke="#0369A1" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="32" cy="18" r="5" fill="#EC4899" stroke="#9D174D" stroke-width="2"/>' +
        '<circle cx="32" cy="37" r="8.5" fill="#F472B6" stroke="#9D174D" stroke-width="2.2"/>' +
        '<line x1="16" y1="56" x2="48" y2="56" stroke="#0284C7" stroke-width="3" stroke-linecap="round"/>' +
        '</svg>'
    },
    train: {
      bg: '#DBEAFE',
      accent: '#1D4ED8',
      svg:
        '<svg viewBox="0 0 64 64" aria-hidden="true">' +
        '<rect x="14" y="12" width="36" height="33" rx="9" fill="#2563EB" stroke="#1E3A8A" stroke-width="2.4"/>' +
        '<rect x="20" y="18" width="24" height="13" rx="3" fill="#BFDBFE" stroke="#1E3A8A" stroke-width="2"/>' +
        '<circle cx="23" cy="38" r="2.8" fill="#FDE047"/>' +
        '<circle cx="41" cy="38" r="2.8" fill="#FDE047"/>' +
        '<line x1="19" y1="52" x2="25" y2="45" stroke="#1E3A8A" stroke-width="3" stroke-linecap="round"/>' +
        '<line x1="45" y1="52" x2="39" y2="45" stroke="#1E3A8A" stroke-width="3" stroke-linecap="round"/>' +
        '<line x1="15" y1="52" x2="49" y2="52" stroke="#64748B" stroke-width="2.8" stroke-linecap="round"/>' +
        '</svg>'
    },
    zoo: {
      bg: '#DCFCE7',
      accent: '#15803D',
      svg:
        '<svg viewBox="0 0 64 64" aria-hidden="true">' +
        '<circle cx="19" cy="20" r="7" fill="#1E293B"/>' +
        '<circle cx="45" cy="20" r="7" fill="#1E293B"/>' +
        '<circle cx="32" cy="35" r="18" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.6"/>' +
        '<ellipse cx="25" cy="33" rx="4.5" ry="5.5" transform="rotate(-15 25 33)" fill="#1E293B"/>' +
        '<ellipse cx="39" cy="33" rx="4.5" ry="5.5" transform="rotate(15 39 33)" fill="#1E293B"/>' +
        '<circle cx="26" cy="32" r="1.5" fill="#FFFFFF"/>' +
        '<circle cx="38" cy="32" r="1.5" fill="#FFFFFF"/>' +
        '<ellipse cx="32" cy="40" rx="3.5" ry="2.4" fill="#1E293B"/>' +
        '<path d="M28 45 Q32 48 36 45" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round"/>' +
        '</svg>'
    },
    science: {
      bg: '#EDE9FE',
      accent: '#6D28D9',
      svg:
        '<svg viewBox="0 0 64 64" aria-hidden="true">' +
        '<path d="M32 10 C42 18 44 31 40 44 L24 44 C20 31 22 18 32 10 Z" fill="#8B5CF6" stroke="#4C1D95" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<circle cx="32" cy="27" r="5.5" fill="#E0F2FE" stroke="#4C1D95" stroke-width="2"/>' +
        '<path d="M24 38 L15 47 L23 47 Z" fill="#F59E0B" stroke="#92400E" stroke-width="1.8" stroke-linejoin="round"/>' +
        '<path d="M40 38 L49 47 L41 47 Z" fill="#F59E0B" stroke="#92400E" stroke-width="1.8" stroke-linejoin="round"/>' +
        '<path d="M28 46 Q32 58 36 46" fill="#EF4444"/>' +
        '</svg>'
    },
    park: {
      bg: '#DCFCE7',
      accent: '#16A34A',
      svg:
        '<svg viewBox="0 0 64 64" aria-hidden="true">' +
        '<rect x="29" y="38" width="6" height="16" rx="2" fill="#92400E"/>' +
        '<circle cx="32" cy="25" r="13" fill="#22C55E" stroke="#15803D" stroke-width="2.4"/>' +
        '<circle cx="22" cy="31" r="9" fill="#4ADE80" stroke="#15803D" stroke-width="2.2"/>' +
        '<circle cx="42" cy="31" r="9" fill="#4ADE80" stroke="#15803D" stroke-width="2.2"/>' +
        '<line x1="14" y1="54" x2="50" y2="54" stroke="#15803D" stroke-width="3" stroke-linecap="round"/>' +
        '</svg>'
    },
    garden: {
      bg: '#FEF3C7',
      accent: '#B45309',
      svg:
        '<svg viewBox="0 0 64 64" aria-hidden="true">' +
        '<path d="M12 26 Q32 12 52 26 L46 30 H18 Z" fill="#DC2626" stroke="#7F1D1D" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M18 35 H46 L48 40 H16 Z" fill="#F59E0B" stroke="#92400E" stroke-width="2"/>' +
        '<line x1="23" y1="30" x2="23" y2="52" stroke="#991B1B" stroke-width="3.2"/>' +
        '<line x1="41" y1="30" x2="41" y2="52" stroke="#991B1B" stroke-width="3.2"/>' +
        '<line x1="14" y1="52" x2="50" y2="52" stroke="#78350F" stroke-width="3.5" stroke-linecap="round"/>' +
        '</svg>'
    },
    library: {
      bg: '#FEF9C3',
      accent: '#CA8A04',
      svg:
        '<svg viewBox="0 0 64 64" aria-hidden="true">' +
        '<path d="M12 19 Q22 15 32 21 V48 Q22 43 12 46 Z" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<path d="M52 19 Q42 15 32 21 V48 Q42 43 52 46 Z" fill="#EFF6FF" stroke="#1E3A8A" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<line x1="17" y1="27" x2="27" y2="29" stroke="#3B82F6" stroke-width="2.2" stroke-linecap="round"/>' +
        '<line x1="17" y1="34" x2="27" y2="36" stroke="#3B82F6" stroke-width="2.2" stroke-linecap="round"/>' +
        '<line x1="37" y1="29" x2="47" y2="27" stroke="#3B82F6" stroke-width="2.2" stroke-linecap="round"/>' +
        '<line x1="37" y1="36" x2="47" y2="34" stroke="#3B82F6" stroke-width="2.2" stroke-linecap="round"/>' +
        '</svg>'
    },
    university: {
      bg: '#E0E7FF',
      accent: '#4338CA',
      svg:
        '<svg viewBox="0 0 64 64" aria-hidden="true">' +
        '<polygon points="32,14 54,25 32,36 10,25" fill="#4338CA" stroke="#1E1B4B" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M20 31 V43 Q32 50 44 43 V31" fill="#6366F1" stroke="#1E1B4B" stroke-width="2.2"/>' +
        '<line x1="50" y1="27" x2="50" y2="42" stroke="#F59E0B" stroke-width="2.8" stroke-linecap="round"/>' +
        '<circle cx="50" cy="44" r="3" fill="#F59E0B"/>' +
        '</svg>'
    },
    art: {
      bg: '#FEE2E2',
      accent: '#B91C1C',
      svg:
        '<svg viewBox="0 0 64 64" aria-hidden="true">' +
        '<rect x="12" y="16" width="40" height="7" rx="2" fill="#DC2626" stroke="#7F1D1D" stroke-width="2"/>' +
        '<rect x="16" y="23" width="32" height="6" rx="2" fill="#EF4444" stroke="#7F1D1D" stroke-width="2"/>' +
        '<rect x="20" y="29" width="24" height="6" rx="2" fill="#DC2626" stroke="#7F1D1D" stroke-width="2"/>' +
        '<rect x="23" y="35" width="6" height="17" fill="#B91C1C" stroke="#7F1D1D" stroke-width="2"/>' +
        '<rect x="35" y="35" width="6" height="17" fill="#B91C1C" stroke="#7F1D1D" stroke-width="2"/>' +
        '<line x1="12" y1="52" x2="52" y2="52" stroke="#7F1D1D" stroke-width="3" stroke-linecap="round"/>' +
        '</svg>'
    },
    airport: {
      bg: '#E0F2FE',
      accent: '#0369A1',
      svg:
        '<svg viewBox="0 0 64 64" aria-hidden="true">' +
        '<path d="M12 36 L28 30 L32 12 L37 12 L36 30 L52 35 L52 40 L36 37 L35 47 L41 51 L41 54 L32 52 L23 54 L23 51 L29 47 L28 37 L12 41 Z" fill="#0EA5E9" stroke="#0C4A6E" stroke-width="2.2" stroke-linejoin="round"/>' +
        '</svg>'
    },
    bridge: {
      bg: '#DBEAFE',
      accent: '#2563EB',
      svg:
        '<svg viewBox="0 0 64 64" aria-hidden="true">' +
        '<line x1="20" y1="16" x2="20" y2="48" stroke="#1E3A8A" stroke-width="3.6" stroke-linecap="round"/>' +
        '<line x1="44" y1="16" x2="44" y2="48" stroke="#1E3A8A" stroke-width="3.6" stroke-linecap="round"/>' +
        '<line x1="20" y1="20" x2="9" y2="42" stroke="#60A5FA" stroke-width="2"/>' +
        '<line x1="20" y1="20" x2="32" y2="42" stroke="#60A5FA" stroke-width="2"/>' +
        '<line x1="44" y1="20" x2="32" y2="42" stroke="#60A5FA" stroke-width="2"/>' +
        '<line x1="44" y1="20" x2="55" y2="42" stroke="#60A5FA" stroke-width="2"/>' +
        '<line x1="8" y1="42" x2="56" y2="42" stroke="#1E40AF" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M10 51 Q21 47 32 51 T54 51" fill="none" stroke="#38BDF8" stroke-width="2.6" stroke-linecap="round"/>' +
        '</svg>'
    },
    stadium: {
      bg: '#FEF3C7',
      accent: '#D97706',
      svg:
        '<svg viewBox="0 0 64 64" aria-hidden="true">' +
        '<circle cx="32" cy="32" r="20" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.6"/>' +
        '<polygon points="32,21 41,28 38,38 26,38 23,28" fill="#1E293B"/>' +
        '<line x1="32" y1="12" x2="32" y2="21" stroke="#1E293B" stroke-width="2"/>' +
        '<line x1="41" y1="28" x2="50" y2="25" stroke="#1E293B" stroke-width="2"/>' +
        '<line x1="23" y1="28" x2="14" y2="25" stroke="#1E293B" stroke-width="2"/>' +
        '<line x1="38" y1="38" x2="45" y2="46" stroke="#1E293B" stroke-width="2"/>' +
        '<line x1="26" y1="38" x2="19" y2="46" stroke="#1E293B" stroke-width="2"/>' +
        '</svg>'
    },
    square: {
      bg: '#FEF3C7',
      accent: '#D97706',
      svg:
        '<svg viewBox="0 0 64 64" aria-hidden="true">' +
        '<polygon points="32,9 38.8,23.5 55,25.5 43,36.8 46.2,53 32,45.2 17.8,53 21,36.8 9,25.5 25.2,23.5" fill="#FBBF24" stroke="#B45309" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<circle cx="32" cy="33" r="6" fill="#FFFBEB"/>' +
        '</svg>'
    },
    landmark: {
      bg: '#FFE4E6',
      accent: '#E11D48',
      svg:
        '<svg viewBox="0 0 64 64" aria-hidden="true">' +
        '<rect x="14" y="24" width="36" height="28" rx="4" fill="#FB7185" stroke="#881337" stroke-width="2.4"/>' +
        '<polygon points="10,25 32,12 54,25" fill="#F43F5E" stroke="#881337" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<path d="M26 52 V38 A6 6 0 0 1 38 38 V52 Z" fill="#FFF1F2" stroke="#881337" stroke-width="2.2"/>' +
        '</svg>'
    },
    metro: {
      bg: '#F1F5F9',
      accent: '#334155',
      svg:
        '<svg viewBox="0 0 64 64" aria-hidden="true">' +
        '<rect x="15" y="13" width="34" height="32" rx="8" fill="#E3002B" stroke="#881337" stroke-width="2.4"/>' +
        '<rect x="21" y="19" width="22" height="12" rx="3" fill="#F8FAFC" stroke="#881337" stroke-width="1.8"/>' +
        '<circle cx="24" cy="38" r="2.8" fill="#FEF08A"/>' +
        '<circle cx="40" cy="38" r="2.8" fill="#FEF08A"/>' +
        '<line x1="20" y1="52" x2="26" y2="45" stroke="#334155" stroke-width="3" stroke-linecap="round"/>' +
        '<line x1="44" y1="52" x2="38" y2="45" stroke="#334155" stroke-width="3" stroke-linecap="round"/>' +
        '</svg>'
    }
  };


  const STATIONS = Network.STATIONS.map(function (raw, idx) {
    const lines = (raw.lines || []).slice();
    const primaryLine = lines[0] || '1';
    const seqNum = LINES[primaryLine]
      ? LINES[primaryLine].stationOrder.indexOf(raw.id) + 1
      : idx + 1;
    return {
      id: raw.id,
      name: raw.name,
      mapName: raw.mapName || raw.name,
      displayLines: raw.displayLines || [raw.mapName || raw.name],
      spokenName: raw.spokenName || raw.name,
      lines: lines,
      isTransfer: Boolean(raw.isTransfer),
      isStarter: Boolean(raw.isStarter),
      x: raw.x,
      y: raw.y,
      label: raw.label,
      fontSize: raw.fontSize || (raw.isStarter ? 54 : (raw.isTransfer ? 34 : 28)),
      stamp: raw.stamp || 'metro',
      ticketCode: 'L' + primaryLine + '-' + String(seqNum).padStart(2, '0')
    };
  });

  const STATION_MAP = Object.create(null);
  STATIONS.forEach(function (station) {
    STATION_MAP[station.id] = station;
  });

  const STARTER_STATIONS = STATIONS.filter(function (s) {
    return s.isStarter;
  });

  function getStationById(id) {
    return STATION_MAP[id] || null;
  }

  function getLineById(lineId) {
    return LINES[String(lineId)] || null;
  }

  function getLineStations(lineId) {
    const line = getLineById(lineId);
    if (!line) return [];
    return line.stationOrder.map(function (sid) {
      return STATION_MAP[sid];
    }).filter(Boolean);
  }

  function getStationsForPool(poolMode, focusLineId) {
    if (poolMode === 'line' && focusLineId && LINES[focusLineId]) {
      return getLineStations(focusLineId);
    }
    if (poolMode === 'all') {
      return STATIONS.slice();
    }
    return STARTER_STATIONS.slice();
  }

  function getLineLabel(station) {
    if (!station || !station.lines || !station.lines.length) return '';
    const names = station.lines.map(function (lid) {
      const line = LINES[lid];
      return line ? line.name : String(lid);
    });
    if (station.isTransfer) {
      return names.join(' · ') + ' 换乘站';
    }
    return names[0];
  }

  function getSpokenName(station) {
    if (!station) return '';
    return station.spokenName || station.name;
  }

  function formatStationTitle(stationOrName) {
    const name = typeof stationOrName === 'string'
      ? stationOrName
      : (stationOrName && (stationOrName.mapName || stationOrName.name)) || '';
    if (!name) return '';
    return name.endsWith('站') ? name : name + '站';
  }

  function formatSpokenTitle(station) {
    const spoken = getSpokenName(station);
    if (!spoken) return '';
    return spoken.endsWith('站') ? spoken : spoken + '站';
  }

  function getStampMeta(station) {
    const key = (station && station.stamp) || 'metro';
    return STAMP_THEMES[key] || STAMP_THEMES.metro;
  }

  return {
    MAP_VIEWBOX: MAP_VIEWBOX,
    LINE_ORDER: LINE_ORDER,
    LINES: LINES,
    RIVERS: RIVERS,
    SHARED_3_4_IDS: SHARED_3_4_IDS,
    STATIONS: STATIONS,
    STARTER_STATIONS: STARTER_STATIONS,
    STATION_MAP: STATION_MAP,
    STAMP_THEMES: STAMP_THEMES,
    getStationById: getStationById,
    getLineById: getLineById,
    getLineStations: getLineStations,
    getStationsForPool: getStationsForPool,
    getLineLabel: getLineLabel,
    getSpokenName: getSpokenName,
    formatStationTitle: formatStationTitle,
    formatSpokenTitle: formatSpokenTitle,
    getStampMeta: getStampMeta
  };
}));
