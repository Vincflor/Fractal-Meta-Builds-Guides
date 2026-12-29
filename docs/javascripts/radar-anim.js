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

    function reset() {
      active = -1;
      svg.classList.remove('spot');
      info.classList.remove('show');
      nodes.forEach(function (n, i) {
        n.g.classList.remove('on', 'near');
        if (n.ring) { n.ring.classList.remove('go'); }
        if (n.text) { n.text.textContent = stats[i].name + ' ' + stats[i].value; }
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
      info.innerHTML = '<b>' + stat.name + ': ' + stat.value + ' / 5</b><br>' + stat.desc;
      info.classList.add('show');
      var r = n.text.getBoundingClientRect();
      var w = radar.getBoundingClientRect();
      info.style.left = Math.max(0, Math.min(r.left + r.width / 2 - w.left - info.offsetWidth / 2, w.width - info.offsetWidth)) + 'px';
      info.style.top = (i === 0 ? r.top - w.top - info.offsetHeight - 8 : r.bottom - w.top + 8) + 'px';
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
