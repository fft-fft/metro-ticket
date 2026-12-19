(function (root) {
  'use strict';

  root.MetroGame = root.MetroGame || {};

  const SVG_NS = 'http://www.w3.org/2000/svg';

  function createSvgEl(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        el.setAttribute(k, String(attrs[k]));
      });
    }
    return el;
  }

  function buildRoundedPath(points, radius, isClosed) {
    const n = points.length;
    if (n < 2) return '';
    const rMax = radius || 18;

    if (!isClosed) {
      let d = 'M ' + points[0].x.toFixed(1) + ' ' + points[0].y.toFixed(1);
      for (let i = 1; i < n - 1; i++) {
        const prev = points[i - 1];
        const curr = points[i];
        const next = points[i + 1];
        const v1x = prev.x - curr.x;
        const v1y = prev.y - curr.y;
        const v2x = next.x - curr.x;
        const v2y = next.y - curr.y;
        const len1 = Math.hypot(v1x, v1y);
        const len2 = Math.hypot(v2x, v2y);
        if (len1 < 0.01 || len2 < 0.01) {
          d += ' L ' + curr.x.toFixed(1) + ' ' + curr.y.toFixed(1);
          continue;
        }
        const r = Math.min(rMax, len1 * 0.35, len2 * 0.35);
        const p1x = curr.x + (v1x / len1) * r;
        const p1y = curr.y + (v1y / len1) * r;
        const p2x = curr.x + (v2x / len2) * r;
        const p2y = curr.y + (v2y / len2) * r;
        d += ' L ' + p1x.toFixed(1) + ' ' + p1y.toFixed(1);
        d += ' Q ' + curr.x.toFixed(1) + ' ' + curr.y.toFixed(1) + ' ' + p2x.toFixed(1) + ' ' + p2y.toFixed(1);
      }
      const last = points[n - 1];
      d += ' L ' + last.x.toFixed(1) + ' ' + last.y.toFixed(1);
      return d;
    }

    let d = '';
    for (let i = 0; i < n; i++) {
      const prev = points[(i - 1 + n) % n];
      const curr = points[i];
      const next = points[(i + 1) % n];
      const v1x = prev.x - curr.x;
      const v1y = prev.y - curr.y;
      const v2x = next.x - curr.x;
      const v2y = next.y - curr.y;
      const len1 = Math.hypot(v1x, v1y);
      const len2 = Math.hypot(v2x, v2y);
      const r = Math.min(rMax, len1 * 0.35, len2 * 0.35);
      const p1x = curr.x + (v1x / len1) * r;
      const p1y = curr.y + (v1y / len1) * r;
      const p2x = curr.x + (v2x / len2) * r;
      const p2y = curr.y + (v2y / len2) * r;
      if (i === 0) d += 'M ' + p1x.toFixed(1) + ' ' + p1y.toFixed(1);
      else d += ' L ' + p1x.toFixed(1) + ' ' + p1y.toFixed(1);
      d += ' Q ' + curr.x.toFixed(1) + ' ' + curr.y.toFixed(1) + ' ' + p2x.toFixed(1) + ' ' + p2y.toFixed(1);
    }
    return d + ' Z';
  }

  function createMetroMap(svgEl, Data, onStationSelect) {
    const VB_X = 0;
    const VB_Y = 0;
    const VB_W = Data.MAP_VIEWBOX.width;
    const VB_H = Data.MAP_VIEWBOX.height;
    svgEl.innerHTML = '';
    svgEl.setAttribute('viewBox', VB_X + ' ' + VB_Y + ' ' + VB_W + ' ' + VB_H);

    const defs = createSvgEl('defs');
    const dotPattern = createSvgEl('pattern', {
      id: 'sh-metro-dots',
      width: '32',
      height: '32',
      patternUnits: 'userSpaceOnUse'
    });
    dotPattern.appendChild(createSvgEl('circle', {
      cx: '16',
      cy: '16',
      r: '1.2',
      fill: '#D6CEBA'
    }));
    defs.appendChild(dotPattern);

    const softShadow = createSvgEl('filter', {
      id: 'sh-node-shadow',
      x: '-25%',
      y: '-25%',
      width: '150%',
      height: '150%'
    });
    softShadow.appendChild(createSvgEl('feDropShadow', {
      dx: '0',
      dy: '2.5',
      stdDeviation: '2.5',
      'flood-color': '#182B49',
      'flood-opacity': '0.18'
    }));
    defs.appendChild(softShadow);
    svgEl.appendChild(defs);

    const bgLayer = createSvgEl('g', { class: 'map-bg-layer' });
    bgLayer.appendChild(createSvgEl('rect', {
      x: '0', y: '0', width: VB_W, height: VB_H, fill: '#FFFDF8'
    }));
    bgLayer.appendChild(createSvgEl('rect', {
      x: '0', y: '0', width: VB_W, height: VB_H, fill: 'url(#sh-metro-dots)'
    }));

    if (Data.RIVERS && Data.RIVERS.huangpu) {
      bgLayer.appendChild(createSvgEl('path', {
        d: Data.RIVERS.huangpu,
        fill: 'none',
        stroke: '#D9EEFC',
        'stroke-width': '28',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round'
      }));
    }
    if (Data.RIVERS && Data.RIVERS.suzhou) {
      bgLayer.appendChild(createSvgEl('path', {
        d: Data.RIVERS.suzhou,
        fill: 'none',
        stroke: '#D9EEFC',
        'stroke-width': '14',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round'
      }));
    }
    svgEl.appendChild(bgLayer);

    const trackLayer = createSvgEl('g', { class: 'map-track-layer' });
    const pathElements = Object.create(null);
    const drawOrder = Data.LINE_ORDER.slice().reverse();

    drawOrder.forEach(function (lineId) {
      const line = Data.LINES[lineId];
      if (!line) return;
      const lineGroup = createSvgEl('g', {
        class: 'metro-line metro-line-' + lineId,
        'data-line-id': lineId
      });
      (line.paths || [line.stationOrder]).forEach(function (pathIds, pathIdx) {
        const pts = pathIds.map(function (sid) {
          const st = Data.getStationById(sid);
          return { x: st.x, y: st.y };
        });
        const pathD = buildRoundedPath(pts, 16, Boolean(line.isLoop && pathIdx === 0));
        lineGroup.appendChild(createSvgEl('path', {
          d: pathD,
          fill: 'none',
          stroke: '#FFFDF8',
          'stroke-width': lineId === 'maglev' || lineId === 'airport' ? '5.4' : '5.8',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          'vector-effect': 'non-scaling-stroke'
        }));
        const mainPath = createSvgEl('path', {
          d: pathD,
          fill: 'none',
          stroke: line.color,
          'stroke-width': lineId === 'maglev' || lineId === 'airport' ? '3.1' : '3.4',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          'stroke-dasharray': lineId === 'maglev' ? '10 7' : 'none',
          'vector-effect': 'non-scaling-stroke',
          class: 'track-main-path'
        });
        lineGroup.appendChild(mainPath);
        if (pathIdx === 0) pathElements[lineId] = mainPath;
      });
      trackLayer.appendChild(lineGroup);
    });

    const badgeLayer = createSvgEl('g', { class: 'map-line-badges', 'pointer-events': 'none' });
    const lineBadges = [];
    Data.LINE_ORDER.forEach(function (lineId) {
      const line = Data.LINES[lineId];
      const ends = [];
      (line.paths || []).forEach(function (pathIds) {
        ends.push(pathIds[0], pathIds[pathIds.length - 1]);
      });
      const seen = Object.create(null);
      ends.forEach(function (sid) {
        if (seen[sid]) return;
        seen[sid] = true;
        const st = Data.getStationById(sid);
        if (!st) return;
        const g = createSvgEl('g', {
          transform: 'translate(' + (st.x + 18) + ',' + (st.y - 18) + ')'
        });
        const badgeW = line.shortName.length > 1 ? 36 : 26;
        g.appendChild(createSvgEl('rect', {
          x: String(-badgeW / 2),
          y: '-12',
          width: String(badgeW),
          height: '24',
          rx: '7',
          fill: line.color,
          stroke: '#FFFDF8',
          'stroke-width': '2.2'
        }));
        const t = createSvgEl('text', {
          x: '0',
          y: '1',
          'text-anchor': 'middle',
          'dominant-baseline': 'central',
          fill: line.textColor,
          'font-size': line.shortName.length > 1 ? '11' : '14',
          'font-weight': '900'
        });
        t.textContent = line.shortName;
        g.appendChild(t);
        badgeLayer.appendChild(g);
        lineBadges.push({ el: g, x: st.x + 18, y: st.y - 18 });
      });
    });
    trackLayer.appendChild(badgeLayer);
    svgEl.appendChild(trackLayer);

    const trainLayer = createSvgEl('g', { class: 'map-train-layer', 'pointer-events': 'none' });
    const trains = Object.create(null);

    function buildMiniTrain(line) {
      const g = createSvgEl('g', { class: 'mini-train' });
      g.appendChild(createSvgEl('rect', {
        x: '-16', y: '-7', width: '32', height: '14', rx: '5.5',
        fill: '#FFFFFF', stroke: line.color, 'stroke-width': '2.6',
        filter: 'url(#sh-node-shadow)'
      }));
      g.appendChild(createSvgEl('rect', {
        x: '-14', y: '-1.5', width: '28', height: '3.6', rx: '1.5', fill: line.color
      }));
      g.appendChild(createSvgEl('circle', { cx: '13', cy: '2.5', r: '1.6', fill: '#F59E0B' }));
      g.appendChild(createSvgEl('circle', { cx: '-13', cy: '2.5', r: '1.6', fill: '#F59E0B' }));
      return g;
    }

    Data.LINE_ORDER.forEach(function (lineId) {
      const line = Data.LINES[lineId];
      const el = buildMiniTrain(line);
      const defaultVisible = lineId === '1' || lineId === '2';
      if (!defaultVisible) el.setAttribute('opacity', '0');
      trains[lineId] = { el: el, currentLen: 0, animFrame: null, visible: defaultVisible };
      trainLayer.appendChild(el);
    });
    svgEl.appendChild(trainLayer);

    const stationLayer = createSvgEl('g', { class: 'map-station-layer' });
    const stationNodes = Object.create(null);
    const stationViews = Object.create(null);
    const stationMarks = [];
    const camera = { x: VB_X, y: VB_Y, w: VB_W, h: VB_H, animFrame: null };
    let focusedStationId = null;

    function estimateTextBox(station, fontSize) {
      const lines = station.displayLines || [station.mapName || station.name];
      let maxW = 0;
      lines.forEach(function (txt) {
        let w = 0;
        for (let i = 0; i < txt.length; i++) {
          w += /[\u4e00-\u9fa5]/.test(txt[i]) ? fontSize * 1.02 : fontSize * 0.62;
        }
        if (w > maxW) maxW = w;
      });
      const h = lines.length * fontSize * 1.18;
      const cx = station.x + station.label.dx;
      const cy = station.y + station.label.dy + (lines.length > 1 ? fontSize * 0.45 : 0);
      let x1 = cx - maxW / 2;
      if (station.label.anchor === 'start') x1 = cx;
      else if (station.label.anchor === 'end') x1 = cx - maxW;
      return { x: x1 - 7, y: cy - h / 2 - 5, width: maxW + 14, height: h + 10 };
    }

    function labelScale() {
      const rect = svgEl.getBoundingClientRect();
      if (!(rect.width > 8) || !(camera.w > 0)) return 1;
      const ordinaryScreen = 22 * (rect.width / camera.w);
      const maxScreen = rect.width < 720 ? 28 : 32;
      if (ordinaryScreen <= maxScreen) return 1;
      return maxScreen / ordinaryScreen;
    }

    function layoutStationLabel(station, pose) {
      const view = stationViews[station.id];
      if (!view) return;
      const placed = pose || view.pose || {
        dx: station.label.dx,
        dy: station.label.dy,
        anchor: station.label.anchor
      };
      const scale = labelScale();
      const fontSize = view.baseFont * scale;
      const dx = placed.dx * scale;
      const dy = placed.dy * scale;
      const labelX = station.x + dx;
      const labelY = station.y + dy;
      view.pose = placed;
      view.textEl.setAttribute('x', String(labelX));
      view.textEl.setAttribute('y', String(labelY));
      view.textEl.setAttribute('text-anchor', placed.anchor);
      view.textEl.setAttribute('font-size', fontSize.toFixed(2));
      view.tspans.forEach(function (tspan, idx) {
        tspan.setAttribute('x', String(labelX));
        tspan.setAttribute('dy', idx === 0 ? '0' : String(Math.round(fontSize * 1.15)));
      });
      const box = estimateTextBox({
        x: station.x,
        y: station.y,
        label: { dx: dx, dy: dy, anchor: placed.anchor },
        displayLines: station.displayLines,
        mapName: station.mapName,
        name: station.name
      }, fontSize);
      view.box = box;
      view.hitRect.setAttribute('x', box.x.toFixed(1));
      view.hitRect.setAttribute('y', box.y.toFixed(1));
      view.hitRect.setAttribute('width', box.width.toFixed(1));
      view.hitRect.setAttribute('height', box.height.toFixed(1));
      if (view.leaderEl) {
        const dist = Math.hypot(dx, dy);
        if (dist > fontSize * 1.7) {
          view.leaderEl.setAttribute('x2', String(labelX));
          view.leaderEl.setAttribute('y2', String(labelY));
          view.leaderEl.removeAttribute('display');
        } else {
          view.leaderEl.setAttribute('display', 'none');
        }
      }
    }

    function boxesOverlap(a, b, pad) {
      const gap = pad || 3;
      return !(
        a.x + a.width + gap < b.x ||
        b.x + b.width + gap < a.x ||
        a.y + a.height + gap < b.y ||
        b.y + b.height + gap < a.y
      );
    }

    function stationOnScreen(station) {
      const pad = 28;
      return station.x >= camera.x - pad &&
        station.x <= camera.x + camera.w + pad &&
        station.y >= camera.y - pad &&
        station.y <= camera.y + camera.h + pad;
    }

    function labelBoxFromDom(station) {
      const view = stationViews[station.id];
      if (!view || !view.textEl) return view && view.box;
      try {
        const bb = view.textEl.getBBox();
        if (bb && bb.width > 0 && bb.height > 0) {
          return {
            x: bb.x - 5,
            y: bb.y - 4,
            width: bb.width + 10,
            height: bb.height + 8
          };
        }
      } catch (err) {}
      return view.box;
    }

    function resolveLabelOverlaps(stations) {
      const ordered = stations.slice().sort(function (a, b) {
        const pa = (a.id === focusedStationId ? 8 : 0) + (a.isStarter ? 4 : 0) + (a.isTransfer ? 2 : 0);
        const pb = (b.id === focusedStationId ? 8 : 0) + (b.isStarter ? 4 : 0) + (b.isTransfer ? 2 : 0);
        return pb - pa;
      });
      const candidatesFor = function (station) {
        return [
          {
            dx: station.label.dx,
            dy: station.label.dy,
            anchor: station.label.anchor
          },
          { dx: 0, dy: -28, anchor: 'middle' },
          { dx: 0, dy: 32, anchor: 'middle' },
          { dx: 22, dy: -6, anchor: 'start' },
          { dx: -22, dy: -6, anchor: 'end' },
          { dx: 24, dy: -24, anchor: 'start' },
          { dx: -24, dy: -24, anchor: 'end' },
          { dx: 24, dy: 26, anchor: 'start' },
          { dx: -24, dy: 26, anchor: 'end' },
          { dx: 0, dy: -48, anchor: 'middle' },
          { dx: 0, dy: 52, anchor: 'middle' },
          { dx: 40, dy: -10, anchor: 'start' },
          { dx: -40, dy: -10, anchor: 'end' },
          { dx: 40, dy: 28, anchor: 'start' },
          { dx: -40, dy: 28, anchor: 'end' },
          { dx: 0, dy: -68, anchor: 'middle' },
          { dx: 0, dy: 72, anchor: 'middle' },
          { dx: 58, dy: -18, anchor: 'start' },
          { dx: -58, dy: -18, anchor: 'end' },
          { dx: 58, dy: 30, anchor: 'start' },
          { dx: -58, dy: 30, anchor: 'end' },
          { dx: 0, dy: -88, anchor: 'middle' },
          { dx: 0, dy: 92, anchor: 'middle' }
        ];
      };
      const placeOnce = function (station, blockers) {
        const candidates = candidatesFor(station);
        let chosen = candidates[0];
        for (let i = 0; i < candidates.length; i++) {
          layoutStationLabel(station, candidates[i]);
          const box = labelBoxFromDom(station);
          const hit = blockers.some(function (other) {
            return boxesOverlap(box, other, 3);
          });
          if (!hit) {
            chosen = candidates[i];
            break;
          }
        }
        layoutStationLabel(station, chosen);
        return labelBoxFromDom(station);
      };
      const dotBlockers = [];
      stations.forEach(function (other) {
        const markScale = Math.min(1, 1.35 / (VB_W / Math.max(1, camera.w)));
        const r = (other.isTransfer ? 16 : 11) * markScale;
        dotBlockers.push({
          id: other.id,
          x: other.x - r,
          y: other.y - r,
          width: r * 2,
          height: r * 2
        });
      });
      const placed = [];
      ordered.forEach(function (station) {
        const blockers = placed.concat(dotBlockers.filter(function (dot) {
          return dot.id !== station.id;
        }));
        placed.push(placeOnce(station, blockers));
      });
      ordered.forEach(function (station, idx) {
        const others = [];
        ordered.forEach(function (other, otherIdx) {
          if (otherIdx === idx) return;
          others.push(labelBoxFromDom(other));
        });
        const blockers = others.concat(dotBlockers.filter(function (dot) {
          return dot.id !== station.id;
        }));
        const current = labelBoxFromDom(station);
        const hit = blockers.some(function (other) {
          return boxesOverlap(current, other, 3);
        });
        if (hit) placeOnce(station, blockers);
      });
    }

    function labelFullyInsideCamera(box) {
      if (!box) return false;
      const padX = Math.max(4, camera.w * 0.012);
      const padY = Math.max(4, camera.h * 0.018);
      return box.x >= camera.x + padX &&
        box.y >= camera.y + padY &&
        box.x + box.width <= camera.x + camera.w - padX &&
        box.y + box.height <= camera.y + camera.h - padY;
    }

    function nudgeLabelInsideCamera(station) {
      const view = stationViews[station.id];
      if (!view || !view.pose) return;
      const box = labelBoxFromDom(station);
      if (!box) return;
      const padX = Math.max(4, camera.w * 0.012);
      const padY = Math.max(4, camera.h * 0.018);
      let shiftX = 0;
      let shiftY = 0;
      if (box.x < camera.x + padX) shiftX = camera.x + padX - box.x;
      else if (box.x + box.width > camera.x + camera.w - padX) {
        shiftX = camera.x + camera.w - padX - (box.x + box.width);
      }
      if (box.y < camera.y + padY) shiftY = camera.y + padY - box.y;
      else if (box.y + box.height > camera.y + camera.h - padY) {
        shiftY = camera.y + camera.h - padY - (box.y + box.height);
      }
      if (!shiftX && !shiftY) return;
      const scale = labelScale() || 1;
      layoutStationLabel(station, {
        dx: view.pose.dx + shiftX / scale,
        dy: view.pose.dy + shiftY / scale,
        anchor: view.pose.anchor
      });
    }

    function labelPriority(station) {
      let score = 0;
      if (station.id === focusedStationId) score += 1000;
      if (station.isStarter) score += 40;
      if (station.isTransfer) score += 20;
      const focus = focusedStationId ? Data.getStationById(focusedStationId) : null;
      if (focus) {
        score += Math.max(0, 30 - Math.hypot(station.x - focus.x, station.y - focus.y) / 8);
      }
      return score;
    }

    function hideCrowdedLabels(stations) {
      const ordered = stations.slice().sort(function (a, b) {
        return labelPriority(b) - labelPriority(a);
      });
      const kept = [];
      ordered.forEach(function (station) {
        const node = stationNodes[station.id];
        const isFocus = station.id === focusedStationId;
        if (isFocus) nudgeLabelInsideCamera(station);
        const box = labelBoxFromDom(station);
        const clipped = !labelFullyInsideCamera(box);
        const overlapsKept = kept.some(function (other) {
          return boxesOverlap(box, labelBoxFromDom(other), 5);
        });
        if (!isFocus && (clipped || overlapsKept)) {
          if (node) node.classList.add('is-label-hidden');
          return;
        }
        if (isFocus && overlapsKept) {
          for (let i = kept.length - 1; i >= 0; i--) {
            if (boxesOverlap(box, labelBoxFromDom(kept[i]), 5)) {
              const otherNode = stationNodes[kept[i].id];
              if (otherNode) otherNode.classList.add('is-label-hidden');
              kept.splice(i, 1);
            }
          }
        }
        kept.push(station);
        if (node) node.classList.remove('is-label-hidden');
      });
      Data.STATIONS.forEach(function (station) {
        const node = stationNodes[station.id];
        if (!node) return;
        const visible = !node.classList.contains('is-label-hidden');
        node.classList.toggle('is-focus-target', station.id === focusedStationId && visible);
      });
    }

    const drawStations = Data.STATIONS.slice().sort(function (a, b) {
      const pa = (a.isStarter ? 2 : 0) + (a.isTransfer ? 1 : 0);
      const pb = (b.isStarter ? 2 : 0) + (b.isTransfer ? 1 : 0);
      return pa - pb;
    });

    drawStations.forEach(function (station) {
      const primaryLine = Data.LINES[station.lines[0]];
      const isMajor = station.isTransfer || station.isStarter;
      const fontSize = station.fontSize || (station.isStarter ? 28 : (station.isTransfer ? 24 : 22));

      const nodeGroup = createSvgEl('g', {
        class: 'station-node' + (station.isTransfer ? ' is-transfer' : '') + (station.isStarter ? ' is-starter' : ''),
        'data-station-id': station.id,
        role: 'button',
        tabindex: '0',
        'aria-label': Data.formatStationTitle(station) + '（' + Data.getLineLabel(station) + '）'
      });
      const animGroup = createSvgEl('g', { class: 'station-inner' });

      animGroup.appendChild(createSvgEl('circle', {
        cx: station.x,
        cy: station.y,
        r: station.isTransfer ? 18 : 14,
        fill: 'transparent',
        class: 'station-hit-area'
      }));
      const textBox = estimateTextBox(station, fontSize);
      const hitRect = createSvgEl('rect', {
        x: textBox.x.toFixed(1),
        y: textBox.y.toFixed(1),
        width: textBox.width.toFixed(1),
        height: textBox.height.toFixed(1),
        rx: '8',
        fill: 'transparent',
        class: 'station-hit-area station-label-hit'
      });
      animGroup.appendChild(hitRect);

      const leaderEl = createSvgEl('line', {
        x1: String(station.x),
        y1: String(station.y),
        x2: String(station.x + station.label.dx),
        y2: String(station.y + station.label.dy),
        class: 'station-leader',
        stroke: '#C9BFA8',
        'stroke-width': '1.6',
        'stroke-linecap': 'round'
      });
      animGroup.appendChild(leaderEl);

      const markGroup = createSvgEl('g', { class: 'station-mark' });
      markGroup.appendChild(createSvgEl('circle', {
        cx: station.x, cy: station.y, r: station.isTransfer ? '18' : '14', class: 'station-hint-ring'
      }));
      markGroup.appendChild(createSvgEl('circle', {
        cx: station.x, cy: station.y, r: station.isTransfer ? '16' : '13', class: 'station-success-ripple'
      }));

      if (station.isTransfer) {
        markGroup.appendChild(createSvgEl('circle', {
          cx: station.x, cy: station.y, r: '11',
          fill: '#FFFFFF', stroke: '#182B49', 'stroke-width': '3.2',
          filter: 'url(#sh-node-shadow)', class: 'station-dot-outer'
        }));
      } else {
        markGroup.appendChild(createSvgEl('circle', {
          cx: station.x, cy: station.y, r: '8.2', fill: '#FFFDF8'
        }));
        markGroup.appendChild(createSvgEl('circle', {
          cx: station.x, cy: station.y, r: '6.4',
          fill: '#FFFFFF', stroke: primaryLine.color, 'stroke-width': '3.4',
          class: 'station-dot-ring'
        }));
      }
      animGroup.appendChild(markGroup);
      stationMarks.push({ el: markGroup, x: station.x, y: station.y });

      const labelX = station.x + station.label.dx;
      const labelY = station.y + station.label.dy;
      const textEl = createSvgEl('text', {
        x: labelX,
        y: labelY,
        'text-anchor': station.label.anchor,
        'dominant-baseline': 'central',
        fill: isMajor ? '#102340' : '#263954',
        'font-size': String(fontSize),
        'font-weight': isMajor ? '900' : '800',
        class: 'station-name-text'
      });
      const lines = station.displayLines || [station.mapName || station.name];
      const tspans = [];
      if (lines.length === 1) {
        textEl.textContent = lines[0];
      } else {
        lines.forEach(function (part, lineIdx) {
          const tspan = createSvgEl('tspan', {
            x: labelX,
            dy: lineIdx === 0 ? '0' : String(Math.round(fontSize * 1.15))
          });
          tspan.textContent = part;
          textEl.appendChild(tspan);
          tspans.push(tspan);
        });
      }
      animGroup.appendChild(textEl);
      nodeGroup.appendChild(animGroup);
      stationViews[station.id] = {
        baseFont: fontSize,
        textEl: textEl,
        hitRect: hitRect,
        leaderEl: leaderEl,
        tspans: tspans
      };

      function handleActivate(evt) {
        if (didDragRecently) return;
        evt.preventDefault();
        evt.stopPropagation();
        if (typeof onStationSelect === 'function') onStationSelect(station.id);
      }
      nodeGroup.addEventListener('click', handleActivate);
      nodeGroup.addEventListener('keydown', function (evt) {
        if (evt.key === 'Enter' || evt.key === ' ') handleActivate(evt);
      });

      stationNodes[station.id] = nodeGroup;
      stationLayer.appendChild(nodeGroup);
    });
    svgEl.appendChild(stationLayer);

    function findLengthForPoint(pathEl, targetX, targetY) {
      if (!pathEl || typeof pathEl.getTotalLength !== 'function') return 0;
      const total = pathEl.getTotalLength();
      const samples = 260;
      let bestLen = 0;
      let bestDist = Infinity;
      for (let i = 0; i <= samples; i++) {
        const len = (total * i) / samples;
        const pt = pathEl.getPointAtLength(len);
        const dx = pt.x - targetX;
        const dy = pt.y - targetY;
        const d = dx * dx + dy * dy;
        if (d < bestDist) {
          bestDist = d;
          bestLen = len;
        }
      }
      return bestLen;
    }

    function placeTrainAtLength(lineId, len) {
      const pathEl = pathElements[lineId];
      const train = trains[lineId];
      if (!pathEl || !train || typeof pathEl.getTotalLength !== 'function') return;
      const total = pathEl.getTotalLength();
      const clamped = Math.max(0, Math.min(total, len));
      const p = pathEl.getPointAtLength(clamped);
      const pPrev = pathEl.getPointAtLength(Math.max(0, clamped - 3));
      const pNext = pathEl.getPointAtLength(Math.min(total, clamped + 3));
      const angle = (Math.atan2(pNext.y - pPrev.y, pNext.x - pPrev.x) * 180) / Math.PI;
      train.currentLen = clamped;
      const zoom = VB_W / Math.max(1, camera.w);
      const scale = Math.min(1, 1.35 / zoom);
      train.el.setAttribute(
        'transform',
        'translate(' + p.x.toFixed(1) + ',' + p.y.toFixed(1) + ') rotate(' + angle.toFixed(1) + ') scale(' + scale.toFixed(3) + ')'
      );
    }

    function refreshTrains() {
      Data.LINE_ORDER.forEach(function (lineId) {
        const train = trains[lineId];
        if (train) placeTrainAtLength(lineId, train.currentLen);
      });
    }

    function animateTrainTo(lineId, targetLen, durationMs) {
      const train = trains[lineId];
      if (!train) return;
      train.el.setAttribute('opacity', '1');
      train.visible = true;
      if (train.animFrame) {
        cancelAnimationFrame(train.animFrame);
        train.animFrame = null;
      }
      const startLen = train.currentLen;
      const delta = targetLen - startLen;
      if (Math.abs(delta) < 1) {
        placeTrainAtLength(lineId, targetLen);
        return;
      }
      const startTime = performance.now();
      const duration = durationMs || 640;
      function step(now) {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;
        placeTrainAtLength(lineId, startLen + delta * eased);
        if (progress < 1) train.animFrame = requestAnimationFrame(step);
        else train.animFrame = null;
      }
      train.animFrame = requestAnimationFrame(step);
    }

    Data.LINE_ORDER.forEach(function (lid) {
      const pathEl = pathElements[lid];
      if (pathEl && typeof pathEl.getTotalLength === 'function') {
        placeTrainAtLength(lid, pathEl.getTotalLength() * 0.42);
      }
    });

    const MIN_ZOOM = 1.0;
    const MAX_ZOOM = 12;

    function paneAspect() {
      const rect = svgEl.getBoundingClientRect();
      if (rect.width > 8 && rect.height > 8) return rect.width / rect.height;
      return VB_W / VB_H;
    }

    function clampCamera(x, y, w, h) {
      const zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, VB_W / Math.max(1, w)));
      if (zoom <= 1.001) {
        return { x: VB_X, y: VB_Y, w: VB_W, h: VB_H };
      }
      const aspect = paneAspect();
      let cw = VB_W / zoom;
      let ch = cw / aspect;
      if (ch > VB_H) {
        ch = VB_H;
        cw = Math.min(VB_W, ch * aspect);
      }
      if (cw > VB_W) {
        cw = VB_W;
        ch = Math.min(VB_H, cw / aspect);
      }
      const cx = x + w / 2;
      const cy = y + h / 2;
      const maxX = VB_X + VB_W - cw;
      const maxY = VB_Y + VB_H - ch;
      return {
        x: Math.max(VB_X, Math.min(maxX, cx - cw / 2)),
        y: Math.max(VB_Y, Math.min(maxY, cy - ch / 2)),
        w: cw,
        h: ch
      };
    }

    function refreshLabelVisibility(light) {
      const zoom = VB_W / Math.max(1, camera.w);
      const showAllNames = zoom >= 2.15;
      const shown = [];
      Data.STATIONS.forEach(function (station) {
        const node = stationNodes[station.id];
        const view = stationViews[station.id];
        if (!node) return;
        if (view) view.pose = null;
        const major = station.isStarter || station.isTransfer;
        const isFocus = station.id === focusedStationId;
        const show = stationOnScreen(station) && (showAllNames || major || isFocus);
        node.classList.toggle('is-label-hidden', !show);
        node.classList.toggle('is-focus-target', isFocus && show);
        if (show) {
          layoutStationLabel(station);
          shown.push(station);
        }
      });
      if (!light) {
        if (showAllNames) resolveLabelOverlaps(shown);
        hideCrowdedLabels(shown);
      }
      refreshBadges();
      refreshStationMarks();
      refreshTrains();
    }

    function markScale() {
      const zoom = VB_W / Math.max(1, camera.w);
      return Math.min(1, 1.35 / zoom);
    }

    function refreshBadges() {
      const zoom = VB_W / Math.max(1, camera.w);
      const scale = Math.min(1, 1.25 / zoom);
      lineBadges.forEach(function (badge) {
        badge.el.setAttribute(
          'transform',
          'translate(' + badge.x + ',' + badge.y + ') scale(' + scale.toFixed(3) + ')'
        );
      });
    }

    function refreshStationMarks() {
      const scale = markScale();
      stationMarks.forEach(function (mark) {
        mark.el.setAttribute(
          'transform',
          'translate(' + mark.x + ',' + mark.y + ') scale(' + scale.toFixed(3) + ') translate(' + (-mark.x) + ',' + (-mark.y) + ')'
        );
      });
    }

    function applyCamera(box, light) {
      const clamped = clampCamera(box.x, box.y, box.w, box.h);
      camera.x = clamped.x;
      camera.y = clamped.y;
      camera.w = clamped.w;
      camera.h = clamped.h;
      svgEl.setAttribute(
        'viewBox',
        camera.x.toFixed(1) + ' ' + camera.y.toFixed(1) + ' ' + camera.w.toFixed(1) + ' ' + camera.h.toFixed(1)
      );
      refreshLabelVisibility(light);
    }

    function animateCameraTo(targetBox, durationMs) {
      if (camera.animFrame) {
        cancelAnimationFrame(camera.animFrame);
        camera.animFrame = null;
      }
      const goal = clampCamera(targetBox.x, targetBox.y, targetBox.w, targetBox.h);
      const start = { x: camera.x, y: camera.y, w: camera.w, h: camera.h };
      const startTime = performance.now();
      const duration = durationMs || 420;
      function tick(now) {
        const t = Math.min(1, (now - startTime) / duration);
        const ease = 1 - Math.pow(1 - t, 3);
        applyCamera({
          x: start.x + (goal.x - start.x) * ease,
          y: start.y + (goal.y - start.y) * ease,
          w: start.w + (goal.w - start.w) * ease,
          h: start.h + (goal.h - start.h) * ease
        }, t < 1);
        if (t < 1) camera.animFrame = requestAnimationFrame(tick);
        else camera.animFrame = null;
      }
      camera.animFrame = requestAnimationFrame(tick);
    }

    function getZoomLevel() {
      return VB_W / camera.w;
    }

    function zoomBy(factor, clientX, clientY) {
      const rect = svgEl.getBoundingClientRect();
      let anchorRatioX = 0.5;
      let anchorRatioY = 0.5;
      if (typeof clientX === 'number' && typeof clientY === 'number' && rect.width > 0 && rect.height > 0) {
        anchorRatioX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
        anchorRatioY = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      }
      const newW = Math.max(VB_W / MAX_ZOOM, Math.min(VB_W / MIN_ZOOM, camera.w / factor));
      const newH = camera.h * (newW / camera.w);
      const anchorSvgX = camera.x + camera.w * anchorRatioX;
      const anchorSvgY = camera.y + camera.h * anchorRatioY;
      applyCamera({
        x: anchorSvgX - newW * anchorRatioX,
        y: anchorSvgY - newH * anchorRatioY,
        w: newW,
        h: newH
      });
    }

    function resetView(animate) {
      const full = { x: VB_X, y: VB_Y, w: VB_W, h: VB_H };
      if (animate) animateCameraTo(full, 360);
      else applyCamera(full);
    }

    function localZoom() {
      const rect = svgEl.getBoundingClientRect();
      const paneW = rect.width > 8 ? rect.width : 1100;
      const fontZoom = (30 / 22) * (VB_W / paneW);
      const spacingZoom = paneW < 720 ? 6.8 : 5.8;
      return Math.max(2.8, Math.min(MAX_ZOOM, Math.max(fontZoom, spacingZoom)));
    }

    function countStationsInCameraBox(box) {
      let count = 0;
      Data.STATIONS.forEach(function (station) {
        if (
          station.x >= box.x &&
          station.x <= box.x + box.w &&
          station.y >= box.y &&
          station.y <= box.y + box.h
        ) {
          count += 1;
        }
      });
      return count;
    }

    function localZoomForStation(station) {
      const rect = svgEl.getBoundingClientRect();
      const paneW = rect.width > 8 ? rect.width : 1100;
      const limit = paneW < 720 ? 8 : 16;
      let z = localZoom();
      for (let i = 0; i < 16; i++) {
        const box = clampCamera(
          station.x - (VB_W / z) / 2,
          station.y - (VB_H / z) / 2,
          VB_W / z,
          VB_H / z
        );
        if (countStationsInCameraBox(box) <= limit) break;
        if (z >= MAX_ZOOM - 0.01) break;
        z = Math.min(MAX_ZOOM, z + 0.4);
      }
      return z;
    }

    function neighborhoodBox(cx, cy, zoom) {
      const z = zoom || localZoom();
      const w = VB_W / z;
      const h = VB_H / z;
      return { x: cx - w / 2, y: cy - h / 2, w: w, h: h };
    }

    function openingView(animate) {
      const center = Data.STATIONS.find(function (s) { return s.name === '人民广场'; });
      const box = neighborhoodBox(
        center ? center.x : VB_W / 2,
        center ? center.y : VB_H / 2,
        center ? localZoomForStation(center) : localZoom()
      );
      if (animate) animateCameraTo(box, 360);
      else applyCamera(box);
    }

    function focusStation(stationId, zoomScale) {
      const st = Data.getStationById(stationId);
      if (!st) return;
      focusedStationId = stationId;
      const z = zoomScale ? Math.max(1.8, Math.min(MAX_ZOOM, zoomScale)) : localZoomForStation(st);
      animateCameraTo(neighborhoodBox(st.x, st.y, z), 480);
    }

    let isPointerDown = false;
    let didDragRecently = false;
    let pointerStartClientX = 0;
    let pointerStartClientY = 0;
    let dragStartCamX = 0;
    let dragStartCamY = 0;
    let activeTouchPinch = null;

    svgEl.addEventListener('wheel', function (evt) {
      evt.preventDefault();
      if (camera.animFrame) {
        cancelAnimationFrame(camera.animFrame);
        camera.animFrame = null;
      }
      zoomBy(evt.deltaY < 0 ? 1.18 : 1 / 1.18, evt.clientX, evt.clientY);
    }, { passive: false });

    svgEl.addEventListener('mousedown', function (evt) {
      if (evt.button !== 0) return;
      if (camera.w >= VB_W - 1) return;
      isPointerDown = true;
      didDragRecently = false;
      pointerStartClientX = evt.clientX;
      pointerStartClientY = evt.clientY;
      dragStartCamX = camera.x;
      dragStartCamY = camera.y;
      svgEl.classList.add('is-dragging');
    });

    window.addEventListener('mousemove', function (evt) {
      if (!isPointerDown) return;
      const dx = evt.clientX - pointerStartClientX;
      const dy = evt.clientY - pointerStartClientY;
      if (Math.hypot(dx, dy) > 7) didDragRecently = true;
      if (!didDragRecently) return;
      const rect = svgEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      applyCamera({
        x: dragStartCamX - (dx / rect.width) * camera.w,
        y: dragStartCamY - (dy / rect.height) * camera.h,
        w: camera.w,
        h: camera.h
      }, true);
    });

    window.addEventListener('mouseup', function () {
      if (!isPointerDown) return;
      isPointerDown = false;
      svgEl.classList.remove('is-dragging');
      if (didDragRecently) {
        applyCamera(camera);
        setTimeout(function () { didDragRecently = false; }, 60);
      }
    });

    svgEl.addEventListener('touchstart', function (evt) {
      if (evt.touches.length === 2) {
        const t1 = evt.touches[0];
        const t2 = evt.touches[1];
        activeTouchPinch = {
          dist: Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY),
          midX: (t1.clientX + t2.clientX) / 2,
          midY: (t1.clientY + t2.clientY) / 2
        };
        didDragRecently = true;
      } else if (evt.touches.length === 1 && camera.w < VB_W - 1) {
        const t = evt.touches[0];
        isPointerDown = true;
        didDragRecently = false;
        pointerStartClientX = t.clientX;
        pointerStartClientY = t.clientY;
        dragStartCamX = camera.x;
        dragStartCamY = camera.y;
      }
    }, { passive: true });

    svgEl.addEventListener('touchmove', function (evt) {
      if (evt.touches.length === 2 && activeTouchPinch) {
        evt.preventDefault();
        const t1 = evt.touches[0];
        const t2 = evt.touches[1];
        const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
        if (activeTouchPinch.dist > 10) {
          zoomBy(dist / activeTouchPinch.dist, (t1.clientX + t2.clientX) / 2, (t1.clientY + t2.clientY) / 2);
        }
        activeTouchPinch.dist = dist;
      } else if (evt.touches.length === 1 && isPointerDown) {
        const t = evt.touches[0];
        const dx = t.clientX - pointerStartClientX;
        const dy = t.clientY - pointerStartClientY;
        if (Math.hypot(dx, dy) > 8) {
          evt.preventDefault();
          didDragRecently = true;
          const rect = svgEl.getBoundingClientRect();
          applyCamera({
            x: dragStartCamX - (dx / rect.width) * camera.w,
            y: dragStartCamY - (dy / rect.height) * camera.h,
            w: camera.w,
            h: camera.h
          }, true);
        }
      }
    }, { passive: false });

    svgEl.addEventListener('touchend', function () {
      activeTouchPinch = null;
      isPointerDown = false;
      if (didDragRecently) {
        applyCamera(camera);
        setTimeout(function () { didDragRecently = false; }, 80);
      }
    }, { passive: true });

    function clearTransientStates() {
      Object.keys(stationNodes).forEach(function (id) {
        stationNodes[id].classList.remove('is-wrong', 'is-correct', 'is-hint');
      });
    }

    function showHint(stationId, shouldFocus) {
      focusedStationId = stationId;
      Object.keys(stationNodes).forEach(function (id) {
        stationNodes[id].classList.toggle('is-hint', id === stationId);
      });
      const node = stationNodes[stationId];
      if (node) node.classList.remove('is-label-hidden');
      if (shouldFocus !== false) focusStation(stationId);
    }

    function showWrongFeedback(stationId) {
      const el = stationNodes[stationId];
      if (!el) return;
      el.classList.remove('is-wrong');
      void el.getBoundingClientRect();
      el.classList.add('is-wrong');
      setTimeout(function () { el.classList.remove('is-wrong'); }, 650);
    }

    function showCorrectFeedback(stationId) {
      clearTransientStates();
      const station = Data.getStationById(stationId);
      const el = stationNodes[stationId];
      if (el) el.classList.add('is-correct');
      if (station) {
        station.lines.forEach(function (lineId) {
          const pathEl = pathElements[lineId];
          if (pathEl) {
            animateTrainTo(lineId, findLengthForPoint(pathEl, station.x, station.y), 620);
          }
        });
      }
    }

    openingView(false);
    window.addEventListener('resize', function () {
      applyCamera(camera);
    });

    return {
      clearTransientStates: clearTransientStates,
      showHint: showHint,
      showWrongFeedback: showWrongFeedback,
      showCorrectFeedback: showCorrectFeedback,
      zoomIn: function () { zoomBy(1.35); },
      zoomOut: function () { zoomBy(1 / 1.35); },
      resetView: resetView,
      openingView: openingView,
      focusStation: focusStation,
      getZoomLevel: getZoomLevel
    };
  }

  root.MetroGame.createMetroMap = createMetroMap;
}(typeof globalThis !== 'undefined' ? globalThis : this));
