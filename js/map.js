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

  function createMetroMap(svgEl, Data, onStationSelect) {
    svgEl.innerHTML = '';

    // 1. Defs: 柔和圆角投影、背景点阵、换乘站渐变
    const defs = createSvgEl('defs');

    const dotPattern = createSvgEl('pattern', {
      id: 'metro-grid-dots',
      width: '28',
      height: '28',
      patternUnits: 'userSpaceOnUse'
    });
    dotPattern.appendChild(createSvgEl('circle', {
      cx: '14',
      cy: '14',
      r: '1.35',
      fill: '#D8D1BE',
      opacity: '0.55'
    }));
    defs.appendChild(dotPattern);

    const cardShadow = createSvgEl('filter', {
      id: 'plaque-shadow',
      x: '-18%',
      y: '-18%',
      width: '136%',
      height: '150%'
    });
    cardShadow.appendChild(createSvgEl('feDropShadow', {
      dx: '0',
      dy: '4',
      stdDeviation: '4',
      'flood-color': '#1A355B',
      'flood-opacity': '0.13'
    }));
    defs.appendChild(cardShadow);

    const transferGrad = createSvgEl('linearGradient', {
      id: 'transfer-border-grad',
      x1: '0%',
      y1: '0%',
      x2: '100%',
      y2: '100%'
    });
    transferGrad.appendChild(createSvgEl('stop', { offset: '0%', 'stop-color': '#E53935' }));
    transferGrad.appendChild(createSvgEl('stop', { offset: '50%', 'stop-color': '#F59E0B' }));
    transferGrad.appendChild(createSvgEl('stop', { offset: '100%', 'stop-color': '#1976D2' }));
    defs.appendChild(transferGrad);

    svgEl.appendChild(defs);

    // 2. 背景层：淡点阵 + 原创浅水色小河装饰带（弱对比，不干扰线路阅读）
    const bgLayer = createSvgEl('g', { class: 'map-bg-layer' });
    bgLayer.appendChild(createSvgEl('rect', {
      x: '0',
      y: '0',
      width: '960',
      height: '440',
      rx: '22',
      fill: '#FFFDF8'
    }));
    bgLayer.appendChild(createSvgEl('rect', {
      x: '0',
      y: '0',
      width: '960',
      height: '440',
      rx: '22',
      fill: 'url(#metro-grid-dots)'
    }));

    // 原创示意图淡色小河（纯装饰，不照搬任何城市地图）
    bgLayer.appendChild(createSvgEl('path', {
      d: 'M -10 250 C 120 210, 210 255, 340 220 C 460 185, 530 285, 675 268 C 790 254, 865 180, 975 205',
      fill: 'none',
      stroke: '#E8F4FD',
      'stroke-width': '34',
      'stroke-linecap': 'round'
    }));
    bgLayer.appendChild(createSvgEl('path', {
      d: 'M 40 245 Q 70 237 100 245 M 215 236 Q 245 228 275 236 M 780 230 Q 810 220 840 226',
      fill: 'none',
      stroke: '#CFE8FA',
      'stroke-width': '2.5',
      'stroke-linecap': 'round'
    }));

    svgEl.appendChild(bgLayer);

    // 3. 居中主图容器（使左右留白完全对称：左 41px / 右 42px）
    const diagramGroup = createSvgEl('g', {
      class: 'map-diagram-group',
      transform: 'translate(27, 0)'
    });

    // 地铁轨道层（红线 & 蓝线）
    const trackLayer = createSvgEl('g', { class: 'map-track-layer' });
    const pathElements = {};

    ['red', 'blue'].forEach(function (lineKey) {
      const line = Data.LINES[lineKey];
      const lineGroup = createSvgEl('g', { class: 'metro-line metro-line-' + lineKey });

      // 柔和轨道投影
      lineGroup.appendChild(createSvgEl('path', {
        d: line.pathD,
        fill: 'none',
        stroke: 'rgba(26, 53, 91, 0.10)',
        'stroke-width': '18',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        transform: 'translate(0, 4)'
      }));

      // 白色外描边（让线路在底图上轮廓分明）
      lineGroup.appendChild(createSvgEl('path', {
        d: line.pathD,
        fill: 'none',
        stroke: '#FFFDF8',
        'stroke-width': '23',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round'
      }));

      // 主线路轨道
      const mainPath = createSvgEl('path', {
        d: line.pathD,
        fill: 'none',
        stroke: line.color,
        'stroke-width': '15',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        class: 'track-main-path'
      });
      lineGroup.appendChild(mainPath);
      pathElements[lineKey] = mainPath;

      // 轨道内部高光线
      lineGroup.appendChild(createSvgEl('path', {
        d: line.pathD,
        fill: 'none',
        stroke: 'rgba(255, 255, 255, 0.30)',
        'stroke-width': '3.5',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'stroke-dasharray': '18 14'
      }));

      // 线路起点标识牌（红线 / 蓝线）
      const badgeGroup = createSvgEl('g', {
        transform: 'translate(' + line.badgePos.x + ',' + line.badgePos.y + ')'
      });
      badgeGroup.appendChild(createSvgEl('rect', {
        x: '-38',
        y: '-21',
        width: '76',
        height: '42',
        rx: '14',
        fill: line.color,
        filter: 'url(#plaque-shadow)'
      }));
      badgeGroup.appendChild(createSvgEl('rect', {
        x: '-35',
        y: '-18',
        width: '70',
        height: '36',
        rx: '11',
        fill: 'none',
        stroke: 'rgba(255,255,255,0.45)',
        'stroke-width': '1.6'
      }));
      const badgeText = createSvgEl('text', {
        x: '0',
        y: '1',
        'text-anchor': 'middle',
        'dominant-baseline': 'central',
        fill: '#FFFFFF',
        'font-size': '20',
        'font-weight': '800',
        'letter-spacing': '2'
      });
      badgeText.textContent = line.name;
      badgeGroup.appendChild(badgeText);
      lineGroup.appendChild(badgeGroup);

      // 终点圆帽小指示
      lineGroup.appendChild(createSvgEl('circle', {
        cx: '860',
        cy: lineKey === 'red' ? '120' : '320',
        r: '5',
        fill: '#FFFFFF',
        opacity: '0.8'
      }));

      trackLayer.appendChild(lineGroup);
    });

    diagramGroup.appendChild(trackLayer);

    // 4. 迷你可爱地铁列车层（在轨道上行驶到答对的车站）
    const trainLayer = createSvgEl('g', { class: 'map-train-layer', 'pointer-events': 'none' });

    function buildMiniTrain(lineKey, bodyColor, roofColor) {
      const g = createSvgEl('g', { class: 'mini-train mini-train-' + lineKey });
      // 柔和列车阴影
      g.appendChild(createSvgEl('rect', {
        x: '-23',
        y: '-10',
        width: '46',
        height: '22',
        rx: '9',
        fill: 'rgba(24, 43, 73, 0.22)',
        transform: 'translate(0, 4)'
      }));
      // 车身
      g.appendChild(createSvgEl('rect', {
        x: '-23',
        y: '-12',
        width: '46',
        height: '22',
        rx: '9',
        fill: bodyColor,
        stroke: '#FFFFFF',
        'stroke-width': '2.4'
      }));
      // 车顶条纹
      g.appendChild(createSvgEl('rect', {
        x: '-17',
        y: '-9',
        width: '34',
        height: '4',
        rx: '2',
        fill: roofColor
      }));
      // 三扇明亮车窗
      [-12, -2, 8].forEach(function (wx) {
        g.appendChild(createSvgEl('rect', {
          x: String(wx),
          y: '-4',
          width: '8',
          height: '8',
          rx: '2.2',
          fill: '#FFFBEB',
          stroke: 'rgba(24,43,73,0.18)',
          'stroke-width': '0.9'
        }));
      });
      // 车头暖黄小车灯
      g.appendChild(createSvgEl('circle', {
        cx: '19',
        cy: '1',
        r: '2.4',
        fill: '#FDE047'
      }));
      g.appendChild(createSvgEl('circle', {
        cx: '-19',
        cy: '1',
        r: '2.4',
        fill: '#FDE047'
      }));
      return g;
    }

    const trains = {
      red: {
        el: buildMiniTrain('red', '#D32F2F', '#FFCDD2'),
        currentLen: 0,
        animFrame: null
      },
      blue: {
        el: buildMiniTrain('blue', '#1565C0', '#BBDEFB'),
        currentLen: 0,
        animFrame: null
      }
    };
    trainLayer.appendChild(trains.red.el);
    trainLayer.appendChild(trains.blue.el);
    diagramGroup.appendChild(trainLayer);

    // 5. 车站交互节点层（站圆点 + 连接小刻度 + 超大汉字站名牌 + 宽大触摸热区）
    const stationLayer = createSvgEl('g', { class: 'map-station-layer' });
    const stationNodes = Object.create(null);

    Data.STATIONS.forEach(function (station) {
      const primaryLine = Data.LINES[station.lines[0]];
      const nodeGroup = createSvgEl('g', {
        class: 'station-node' + (station.isTransfer ? ' is-transfer' : ' line-' + station.lines[0]),
        'data-station-id': station.id,
        role: 'button',
        tabindex: '0',
        'aria-label': station.name + '站' + (station.isTransfer ? '（红线与蓝线换乘站）' : '（' + primaryLine.name + '）')
      });

      // 内部动画容器（用于轻柔抖动或放大反馈）
      const animGroup = createSvgEl('g', { class: 'station-inner' });

      // A. 超大透明点击热区（覆盖圆点 + 站名牌，5岁小朋友手指怎么点都灵）
      let hitAttrs;
      if (station.labelPos === 'top') {
        hitAttrs = { x: station.x - 76, y: 18, width: 152, height: 130, rx: 24 };
      } else if (station.labelPos === 'bottom') {
        hitAttrs = { x: station.x - 76, y: 292, width: 152, height: 130, rx: 24 };
      } else {
        // 星星换乘站（节点 + 右侧站牌一起作为大热区）
        hitAttrs = { x: station.x - 38, y: 174, width: 238, height: 96, rx: 26 };
      }
      hitAttrs.fill = 'transparent';
      hitAttrs.class = 'station-hit-area';
      animGroup.appendChild(createSvgEl('rect', hitAttrs));

      // B. 站圆点到站名牌的精致引导短线
      if (station.labelPos === 'top') {
        animGroup.appendChild(createSvgEl('line', {
          x1: station.x,
          y1: station.y - 18,
          x2: station.labelX,
          y2: station.labelY + 29,
          stroke: primaryLine.color,
          'stroke-width': '3.5',
          'stroke-linecap': 'round',
          opacity: '0.65'
        }));
      } else if (station.labelPos === 'bottom') {
        animGroup.appendChild(createSvgEl('line', {
          x1: station.x,
          y1: station.y + 18,
          x2: station.labelX,
          y2: station.labelY - 29,
          stroke: primaryLine.color,
          'stroke-width': '3.5',
          'stroke-linecap': 'round',
          opacity: '0.65'
        }));
      } else {
        animGroup.appendChild(createSvgEl('line', {
          x1: station.x + 25,
          y1: station.y,
          x2: station.labelX - 67,
          y2: station.labelY,
          stroke: '#D97706',
          'stroke-width': '3.5',
          'stroke-linecap': 'round',
          opacity: '0.75'
        }));
      }

      // C. 提示光环 & 答对扩散波纹环（围绕车站圆点）
      animGroup.appendChild(createSvgEl('circle', {
        cx: station.x,
        cy: station.y,
        r: station.isTransfer ? '30' : '24',
        class: 'station-hint-ring'
      }));
      animGroup.appendChild(createSvgEl('circle', {
        cx: station.x,
        cy: station.y,
        r: station.isTransfer ? '26' : '20',
        class: 'station-success-ripple'
      }));

      // D. 车站圆点（换乘站为双色圆环 + 换乘枢纽造型）
      if (station.isTransfer) {
        // 白色外底衬
        animGroup.appendChild(createSvgEl('circle', {
          cx: station.x,
          cy: station.y,
          r: '27',
          fill: '#FFFDF8',
          filter: 'url(#plaque-shadow)'
        }));
        // 上半红弧
        animGroup.appendChild(createSvgEl('path', {
          d: 'M ' + (station.x - 21) + ' ' + station.y + ' A 21 21 0 0 1 ' + (station.x + 21) + ' ' + station.y,
          fill: 'none',
          stroke: Data.LINES.red.color,
          'stroke-width': '7.5',
          'stroke-linecap': 'round'
        }));
        // 下半蓝弧
        animGroup.appendChild(createSvgEl('path', {
          d: 'M ' + (station.x + 21) + ' ' + station.y + ' A 21 21 0 0 1 ' + (station.x - 21) + ' ' + station.y,
          fill: 'none',
          stroke: Data.LINES.blue.color,
          'stroke-width': '7.5',
          'stroke-linecap': 'round'
        }));
        // 内白芯 + 换乘双圆心
        animGroup.appendChild(createSvgEl('circle', {
          cx: station.x,
          cy: station.y,
          r: '13',
          fill: '#FFFFFF',
          stroke: '#F59E0B',
          'stroke-width': '3'
        }));
        animGroup.appendChild(createSvgEl('circle', {
          cx: station.x,
          cy: station.y,
          r: '5.5',
          fill: '#F59E0B'
        }));
      } else {
        animGroup.appendChild(createSvgEl('circle', {
          cx: station.x,
          cy: station.y,
          r: '20',
          fill: '#FFFDF8',
          filter: 'url(#plaque-shadow)'
        }));
        animGroup.appendChild(createSvgEl('circle', {
          cx: station.x,
          cy: station.y,
          r: '15.5',
          fill: '#FFFFFF',
          stroke: primaryLine.color,
          'stroke-width': '6.5',
          class: 'station-dot-ring'
        }));
      }

      // E. 超大清晰汉字站名牌
      const plaqueW = station.isTransfer ? 138 : 132;
      const plaqueH = station.isTransfer ? 64 : 58;
      const plaqueX = station.labelX - plaqueW / 2;
      const plaqueY = station.labelY - plaqueH / 2;

      const plaqueGroup = createSvgEl('g', { class: 'station-plaque' });

      // 站牌主体（带立体底部厚度）
      plaqueGroup.appendChild(createSvgEl('rect', {
        x: plaqueX,
        y: plaqueY + 4,
        width: plaqueW,
        height: plaqueH,
        rx: '18',
        fill: station.isTransfer ? '#D97706' : primaryLine.color,
        opacity: '0.22'
      }));

      plaqueGroup.appendChild(createSvgEl('rect', {
        x: plaqueX,
        y: plaqueY,
        width: plaqueW,
        height: plaqueH,
        rx: '18',
        fill: '#FFFFFF',
        stroke: station.isTransfer ? 'url(#transfer-border-grad)' : primaryLine.color,
        'stroke-width': '3.5',
        filter: 'url(#plaque-shadow)',
        class: 'station-plaque-bg'
      }));

      // 站名文字（两个大号清晰汉字，高对比度，易辨认）
      const nameText = createSvgEl('text', {
        x: station.labelX,
        y: station.isTransfer ? station.labelY - 5 : station.labelY + 1,
        'text-anchor': 'middle',
        'dominant-baseline': 'central',
        fill: '#182B49',
        'font-size': '34',
        'font-weight': '800',
        'letter-spacing': '4',
        class: 'station-name-text'
      });
      nameText.textContent = station.name;
      plaqueGroup.appendChild(nameText);

      // 换乘站小标签
      if (station.isTransfer) {
        plaqueGroup.appendChild(createSvgEl('rect', {
          x: station.labelX - 38,
          y: plaqueY + plaqueH - 17,
          width: '76',
          height: '22',
          rx: '11',
          fill: '#FEF3C7',
          stroke: '#F59E0B',
          'stroke-width': '1.6'
        }));
        const tagText = createSvgEl('text', {
          x: station.labelX,
          y: plaqueY + plaqueH - 6,
          'text-anchor': 'middle',
          'dominant-baseline': 'central',
          fill: '#92400E',
          'font-size': '13',
          'font-weight': '800',
          'letter-spacing': '1'
        });
        tagText.textContent = '换乘站';
        plaqueGroup.appendChild(tagText);
      }

      animGroup.appendChild(plaqueGroup);
      nodeGroup.appendChild(animGroup);

      // 绑定点击与键盘交互
      function handleActivate(evt) {
        evt.preventDefault();
        if (typeof onStationSelect === 'function') {
          onStationSelect(station.id);
        }
      }

      nodeGroup.addEventListener('click', handleActivate);
      nodeGroup.addEventListener('keydown', function (evt) {
        if (evt.key === 'Enter' || evt.key === ' ') {
          handleActivate(evt);
        }
      });

      stationNodes[station.id] = nodeGroup;
      stationLayer.appendChild(nodeGroup);
    });

    diagramGroup.appendChild(stationLayer);
    svgEl.appendChild(diagramGroup);

    // 6. 路径长度采样，用于让小地铁列车精准沿着轨道行驶并平滑转弯
    function findLengthForPoint(pathEl, targetX, targetY) {
      if (!pathEl || typeof pathEl.getTotalLength !== 'function') return 0;
      const total = pathEl.getTotalLength();
      const samples = 240;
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

    const stationLengths = { red: {}, blue: {} };

    function computeTrainStops() {
      ['red', 'blue'].forEach(function (lineKey) {
        const pathEl = pathElements[lineKey];
        const total = pathEl && typeof pathEl.getTotalLength === 'function' ? pathEl.getTotalLength() : 0;
        Data.LINES[lineKey].stationOrder.forEach(function (sid) {
          const st = Data.getStationById(sid);
          const exactLen = findLengthForPoint(pathEl, st.x, st.y);
          // 让列车优雅停靠在车站圆点旁，不遮挡车站图标
          let stopLen = exactLen;
          if (sid === 'taiyang' || sid === 'pingguo') {
            stopLen = Math.min(total - 20, exactLen + 48);
          } else if (sid === 'yueliang' || sid === 'xiangjiao') {
            stopLen = Math.min(total - 20, exactLen + 48);
          } else if (sid === 'xingxing') {
            stopLen = Math.max(20, exactLen - 48);
          } else if (sid === 'caihong' || sid === 'huoche') {
            stopLen = Math.max(20, exactLen - 48);
          }
          stationLengths[lineKey][sid] = stopLen;
        });
      });
    }

    function placeTrainAtLength(lineKey, len) {
      const pathEl = pathElements[lineKey];
      const train = trains[lineKey];
      if (!pathEl || !train || typeof pathEl.getTotalLength !== 'function') return;
      const total = pathEl.getTotalLength();
      const clamped = Math.max(0, Math.min(total, len));
      const p = pathEl.getPointAtLength(clamped);
      const pPrev = pathEl.getPointAtLength(Math.max(0, clamped - 3));
      const pNext = pathEl.getPointAtLength(Math.min(total, clamped + 3));
      const angle = (Math.atan2(pNext.y - pPrev.y, pNext.x - pPrev.x) * 180) / Math.PI;
      train.currentLen = clamped;
      train.el.setAttribute('transform', 'translate(' + p.x.toFixed(1) + ',' + p.y.toFixed(1) + ') rotate(' + angle.toFixed(1) + ')');
    }

    function animateTrainTo(lineKey, targetLen, durationMs) {
      const train = trains[lineKey];
      if (!train) return;
      if (train.animFrame) {
        cancelAnimationFrame(train.animFrame);
        train.animFrame = null;
      }
      const startLen = train.currentLen;
      const delta = targetLen - startLen;
      if (Math.abs(delta) < 1) {
        placeTrainAtLength(lineKey, targetLen);
        return;
      }
      const startTime = performance.now();
      const duration = durationMs || 680;

      function step(now) {
        const progress = Math.min(1, (now - startTime) / duration);
        // 平滑缓动
        const eased = progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;
        placeTrainAtLength(lineKey, startLen + delta * eased);
        if (progress < 1) {
          train.animFrame = requestAnimationFrame(step);
        } else {
          train.animFrame = null;
        }
      }
      train.animFrame = requestAnimationFrame(step);
    }

    computeTrainStops();
    // 初始将两列小地铁停在首段轨道中间空旷处（太阳-月亮之间、苹果-香蕉之间）
    const initRedLen = findLengthForPoint(pathElements.red, 242, 120);
    const initBlueLen = findLengthForPoint(pathElements.blue, 242, 320);
    placeTrainAtLength('red', initRedLen);
    placeTrainAtLength('blue', initBlueLen);

    // 7. 对外状态控制 API
    function clearTransientStates() {
      Object.keys(stationNodes).forEach(function (id) {
        const el = stationNodes[id];
        el.classList.remove('is-wrong', 'is-correct', 'is-hint');
      });
    }

    function showHint(stationId) {
      Object.keys(stationNodes).forEach(function (id) {
        stationNodes[id].classList.toggle('is-hint', id === stationId);
      });
    }

    function showWrongFeedback(stationId) {
      const el = stationNodes[stationId];
      if (!el) return;
      el.classList.remove('is-wrong');
      // 强制重排以重新触发抖动动画
      void el.getBoundingClientRect();
      el.classList.add('is-wrong');
      setTimeout(function () {
        el.classList.remove('is-wrong');
      }, 650);
    }

    function showCorrectFeedback(stationId) {
      clearTransientStates();
      const station = Data.getStationById(stationId);
      const el = stationNodes[stationId];
      if (el) {
        el.classList.add('is-correct');
      }
      if (station) {
        station.lines.forEach(function (lineKey) {
          const stopLen = stationLengths[lineKey][station.id];
          if (typeof stopLen === 'number') {
            animateTrainTo(lineKey, stopLen, 640);
          }
        });
      }
    }

    return {
      clearTransientStates: clearTransientStates,
      showHint: showHint,
      showWrongFeedback: showWrongFeedback,
      showCorrectFeedback: showCorrectFeedback
    };
  }

  root.MetroGame.createMetroMap = createMetroMap;
}(typeof globalThis !== 'undefined' ? globalThis : this));
