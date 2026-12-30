(function () {
  'use strict';

  var CX = 220;
  var CY = 145;
  var R = 85;

  function init() {
    var radar = document.querySelector('.sb-radar');
    if (!radar) { return; }
    var svg = radar.querySelector('#chart');
    var info = radar.querySelector('#info');
    if (!svg || !info) { return; }

    var shape = svg.querySelector('#shape');
    var groups = Array.prototype.slice.call(svg.querySelectorAll('.stat'));
    if (!shape || !groups.length) { return; }

    var links = Array.prototype.slice.call(svg.querySelectorAll('.links'));
    var fades = [0, 1].map(function (j) {
      return {
        grad: svg.querySelector('#fade' + j),
        lines: links.filter(function (line) {
          return line.getAttribute('stroke') === 'url(#fade' + j + ')';
        })
      };
    });

    var stats = groups.map(function (g) {
      return {
        name: g.getAttribute('data-name') || '',
        value: Number(g.getAttribute('data-value')) || 0,
        desc: g.getAttribute('data-desc') || ''
      };
    });

    var nodes = groups.map(function (g, i) {
      return {
        g: g,
        ring: g.querySelector('.ring'),
        dot: g.querySelector('.dot'),
        text: g.querySelector('text')
      };
    });

    var active = -1;

    function pt(i, r) {
      var a = (-90 + i * 72) * Math.PI / 180;
      return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
    }

    function draw(values) {
      var p = values.map(function (v, i) { return pt(i, R * v / 5); });
      shape.setAttribute('points', p.join(' '));
      fades.forEach(function (fade, j) {
        var a = p[active];
        var b = p[(active + (j ? 1 : 4)) % 5];
        var ents = [fade.grad].concat(fade.lines.filter(Boolean));
        ents.forEach(function (e) {
          if (!e) { return; }
          e.style.display = active < 0 ? 'none' : '';
          if (active >= 0) {
            [['x1', a[0]], ['y1', a[1]], ['x2', b[0]], ['y2', b[1]]].forEach(function (kv) {
              e.setAttribute(kv[0], kv[1]);
            });
          }
        });
      });
      p.forEach(function (xy, i) {
        [nodes[i].dot, nodes[i].ring].forEach(function (c) {
          if (!c) { return; }
          c.setAttribute('cx', xy[0]);
          c.setAttribute('cy', xy[1]);
        });
      });
    }

    function setLabel(node, stat) {
      if (!node.text) { return; }
      node.text.textContent = stat.name + ' ';
      var value = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
      value.setAttribute('class', 'sb-radar-val');
      value.textContent = stat.value;
      node.text.appendChild(value);
    }

    function reset() {
      active = -1;
      svg.classList.remove('spot');
      info.classList.remove('show');
      nodes.forEach(function (n, i) {
        n.g.classList.remove('on', 'near');
        if (n.ring) { n.ring.classList.remove('go'); }
        setLabel(n, stats[i]);
      });
      draw(stats.map(function (s) { return s.value; }));
    }

    function select(i) {
      if (active === i) { return; }
      reset();
      active = i;
      draw(stats.map(function (s) { return s.value; }));
      var n = nodes[i];
      var stat = stats[i];
      n.g.classList.add('on');
      svg.classList.add('spot');
      nodes[(i + 4) % 5].g.classList.add('near');
      nodes[(i + 1) % 5].g.classList.add('near');
      info.innerHTML = '<b>' + stat.name + ': <span class="sb-radar-info-val">' + stat.value + ' / 5</span></b><br>' + stat.desc;
      info.classList.add('show');
      var r = n.text.getBoundingClientRect();
      var wrap = radar.getBoundingClientRect();
      var bounds = ((radar.closest('.md-content') || radar.parentElement) || radar).getBoundingClientRect();
      var labelLeft = r.left - wrap.left;
      var labelRight = r.right - wrap.left;
      var labelTop = r.top - wrap.top;
      var labelBottom = r.bottom - wrap.top;
      var infoW = info.offsetWidth;
      var infoH = info.offsetHeight;
      var gap = 10;
      var pad = 8;
      var left = null;
      var top = null;
      if (i === 4) {
        // Achieving mastery: the info panel opens to the left of its label.
        var leftSide = labelLeft - infoW - gap;
        if (wrap.left + leftSide >= bounds.left + pad) {
          left = leftSide;
          top = labelTop + (r.height - infoH) / 2;
        }
      } else if (i === 1) {
        // Dps: the info panel opens to the right of its label.
        var rightSide = labelRight + gap;
        if (wrap.left + rightSide + infoW <= bounds.right - pad) {
          left = rightSide;
          top = labelTop + (r.height - infoH) / 2;
        }
      }
      if (left === null) {
        left = Math.max(0, Math.min(labelLeft + r.width / 2 - infoW / 2, wrap.width - infoW));
        var host = radar.closest('.sb-stats') || radar.parentElement || radar;
        var hostRect = host.getBoundingClientRect();
        var above = labelTop - infoH - pad;
        var fitsAbove = wrap.top + above >= hostRect.top + 4;
        top = i === 0 && fitsAbove ? above : labelBottom + pad;
      }
      info.style.left = Math.round(left) + 'px';
      info.style.top = Math.round(top) + 'px';
      draw(stats.map(function (s) { return s.value; }));
    }

    nodes.forEach(function (n, i) {
      n.g.addEventListener('pointerenter', function () { select(i); });
      n.g.addEventListener('focus', function () { select(i); });
      n.g.addEventListener('click', function () { select(i); });
      n.g.addEventListener('pointerleave', function (e) {
        if (e.pointerType === 'mouse') { reset(); }
      });
      n.g.addEventListener('blur', reset);
    });

    reset();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
