(function () {
  'use strict';

  var HIDE_MS = 420;      // arrow pauses behind each hexagon
  var TELEPORT_MS = 520;  // hidden gap when jumping to the next encounter row
  var TRAVEL_TOTAL_MS = 6500;
  var ARROW_HALF_W = 7;   // half of the 14px arrow width

  function init() {
    var box = document.querySelector('.sb-box');
    if (!box) { return; }
    var arrow = box.querySelector(':scope > .sb-chev') || box.querySelector('.sb-chev');
    if (!arrow) { return; }
    var sections = Array.prototype.slice.call(box.querySelectorAll('.sb-box-sec'));
    if (sections.length < 2) { return; }
    var soLine = sections[0].querySelector('.sb-line');
    var nmLine = sections[1].querySelector('.sb-line');
    if (!soLine || !nmLine) { return; }

    var anim = null;
    var raf = 0;
    var startStamp = null;
    var cycle = 10800;

    function linePoints(line, boxRect) {
      var r = line.getBoundingClientRect();
      var left = r.left - boxRect.left - box.clientLeft;
      var width = r.width;
      return {
        left: left,
        right: left + width,
        y: r.top + r.height / 2 - boxRect.top - box.clientTop,
        width: width
      };
    }

    function iconPoints(section, line, boxRect) {
      var nodes = section.querySelectorAll('.sb-hex-wrap, .sb-mini-ic');
      var list = [];
      Array.prototype.forEach.call(nodes, function (el) {
        var r = el.getBoundingClientRect();
        var left = r.left - (boxRect.left + box.clientLeft);
        var cx = left + r.width / 2;
        var x = Math.max(line.left, Math.min(line.right, cx));
        var touchX = Math.max(line.left, Math.min(line.right, left - ARROW_HALF_W));
        list.push({ el: el, x: x, touchX: touchX });
      });
      list.sort(function (a, b) { return a.x - b.x; });
      return list;
    }

    function makeRow(line, icons, isLastRow) {
      var stops = [];
      var start = { x: line.left, y: line.y, el: null, isEnd: false };
      stops.push(start);
      icons.forEach(function (icon) {
        if (stops.length === 1 && Math.abs(icon.x - start.x) < 0.75) {
          start.el = icon.el;
        } else {
          stops.push({ x: icon.x, y: line.y, el: icon.el, touchX: icon.touchX, isEnd: false });
        }
      });
      var last = stops[stops.length - 1];
      if (Math.abs(last.x - line.right) < 0.75) {
        last.isEnd = true;
      } else {
        stops.push({ x: line.right, y: line.y, el: null, isEnd: true });
      }
      stops.forEach(function (stop) {
        if (stop.el) {
          stop.hide = HIDE_MS;
        } else if (stop.isEnd && !isLastRow) {
          stop.hide = TELEPORT_MS;
        } else {
          stop.hide = 0;
        }
      });
      return { stops: stops, isLastRow: isLastRow };
    }

    function build() {
      var phase = startStamp === null ? 0 : (performance.now() - startStamp) % cycle;
      if (anim) {
        anim.cancel();
        anim = null;
      }
      var boxRect = box.getBoundingClientRect();
      if (boxRect.width < 1) { return; }

      var soGeo = linePoints(soLine, boxRect);
      var nmGeo = linePoints(nmLine, boxRect);
      var rows = [
        makeRow(soGeo, iconPoints(sections[0], soGeo, boxRect), false),
        makeRow(nmGeo, iconPoints(sections[1], nmGeo, boxRect), true)
      ];

      var totalDist = 0;
      rows.forEach(function (row) {
        for (var i = 1; i < row.stops.length; i++) {
          totalDist += Math.abs(row.stops[i].x - row.stops[i - 1].x);
        }
      });
      var speed = totalDist > 0 ? totalDist / TRAVEL_TOTAL_MS : 0;

      var frames = [];
      var arrivals = [];
      var lastTime = -1;

      function push(t, x, y, opacity) {
        if (t <= lastTime) { t = lastTime + 0.01; }
        lastTime = t;
        frames.push({ t: t, x: x, y: y, opacity: opacity });
      }

      var cursor = 0;
      var prevRowEndTime = null;

      rows.forEach(function (row, rowIndex) {
        var stops = row.stops;
        var start = stops[0];

        if (rowIndex === 0) {
          if (start.el) {
            arrivals.push({ el: start.el, t: 0 });
            push(0, start.x, start.y, 1);
            push(HIDE_MS, start.x, start.y, 1);
            cursor = HIDE_MS;
          } else {
            cursor = 0;
            push(0, start.x, start.y, 1);
          }
        } else {
          // Teleport from the previous row end: stay hidden, then appear at
          // the next row's starting point without travelling across.
          cursor = prevRowEndTime + TELEPORT_MS + 1;
          push(cursor, start.x, start.y, 1);
        }

        for (var i = 1; i < stops.length; i++) {
          var from = stops[i - 1];
          var stop = stops[i];
          var dist = Math.abs(stop.x - from.x);
          var travel = speed > 0 ? dist / speed : 0;
          var arrival = cursor + travel;
          push(arrival, stop.x, stop.y, 1);

          if (stop.el) {
            var span = stop.x - from.x;
            var ratio = span > 0.001 ? (stop.touchX - from.x) / span : 0;
            ratio = Math.max(0, Math.min(1, ratio));
            arrivals.push({ el: stop.el, t: cursor + travel * ratio });
          }

          if (stop.isEnd && !row.isLastRow) {
            // Hide for the teleport gap, then jump to the next row start.
            push(arrival + 1, stop.x, stop.y, 0);
            push(arrival + stop.hide, stop.x, stop.y, 0);
            prevRowEndTime = arrival;
            cursor = arrival + stop.hide + 1;
          } else if (stop.el) {
            // Pause at the icon center behind the hexagon (opacity stays 1
            // so the icon itself covers the arrow).
            push(arrival + HIDE_MS, stop.x, stop.y, 1);
            cursor = arrival + HIDE_MS;
          } else {
            cursor = arrival;
          }
        }
      });

      var duration = lastTime;
      cycle = duration;
      box.style.setProperty('--route-duration', duration.toFixed(2) + 'ms');

      var keyframes = frames.map(function (f) {
        return {
          offset: f.t / duration,
          opacity: f.opacity,
          transform: 'translate(' + f.x.toFixed(2) + 'px, ' + f.y.toFixed(2) + 'px)'
        };
      });

      anim = arrow.animate(keyframes, {
        duration: duration,
        iterations: Infinity,
        easing: 'linear'
      });
      anim.id = 'sb-route-arrow';
      box._routeArrowAnim = anim;

      arrivals.forEach(function (item) {
        item.el.style.setProperty('--glow-delay', item.t.toFixed(2) + 'ms');
      });

      // Keep the icon glows locked to the arrow timeline so they peak exactly
      // as the arrow reaches each boss/mini-event, even after a re-layout.
      var phaseNow = phase % cycle;
      anim.currentTime = phaseNow;
      Array.prototype.forEach.call(box.querySelectorAll('.sb-hex-wrap, .sb-mini-ic'), function (icon) {
        if (!icon.getAnimations) { return; }
        icon.getAnimations().forEach(function (a) {
          if (a.animationName === 'sb-icon-glow') {
            a.currentTime = phaseNow;
          }
        });
      });
      startStamp = performance.now() - phaseNow;
    }

    function schedule() {
      if (raf) { return; }
      raf = requestAnimationFrame(function () {
        raf = 0;
        build();
      });
    }

    build();
    window.addEventListener('resize', schedule);
    window.addEventListener('load', schedule);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(schedule);
    }
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(schedule);
      ro.observe(box);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
