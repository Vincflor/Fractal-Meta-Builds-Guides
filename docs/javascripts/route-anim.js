(function () {
  'use strict';

  var CYCLE = 3600;
  var SO_END = 0.40;
  var TRANS_END = 0.50;
  var NM_END = 0.90;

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

    box.style.setProperty('--route-duration', CYCLE + 'ms');

    var anim = null;
    var raf = 0;
    var startStamp = null;

    function frameTransform(x, y, deg) {
      return 'translate(' + x.toFixed(2) + 'px, ' + y.toFixed(2) + 'px) rotate(' + deg.toFixed(2) + 'deg)';
    }

    function linePoints(line, boxRect) {
      var r = line.getBoundingClientRect();
      var left = r.left - boxRect.left - box.clientLeft;
      var top = r.top + r.height / 2 - boxRect.top - box.clientTop;
      return {
        start: { x: left, y: top },
        end: { x: left + r.width, y: top },
        width: r.width,
        viewLeft: r.left,
        viewWidth: r.width
      };
    }

    function scheduleGlows(section, line, phaseStart, phaseEnd, boxRect) {
      var r = line.getBoundingClientRect();
      var icons = section.querySelectorAll('.sb-hex-wrap, .sb-mini-ic');
      Array.prototype.forEach.call(icons, function (icon) {
        var ir = icon.getBoundingClientRect();
        var centerX = ir.left + ir.width / 2;
        var frac = r.width > 0 ? (centerX - r.left) / r.width : 0;
        frac = Math.max(0, Math.min(1, frac));
        var arrival = (phaseStart + frac * (phaseEnd - phaseStart)) * CYCLE;
        icon.style.setProperty('--glow-delay', Math.round(arrival) + 'ms');
      });
    }

    function build() {
      var phase = startStamp === null ? 0 : (performance.now() - startStamp) % CYCLE;
      if (anim) {
        anim.cancel();
        anim = null;
      }
      var boxRect = box.getBoundingClientRect();
      if (boxRect.width < 1) { return; }

      var so = linePoints(soLine, boxRect);
      var nm = linePoints(nmLine, boxRect);

      scheduleGlows(sections[0], soLine, 0, SO_END, boxRect);
      scheduleGlows(sections[1], nmLine, TRANS_END, NM_END, boxRect);

      var p0 = so.end;
      var p3 = nm.start;
      var dy = p3.y - p0.y;
      var c1 = { x: p0.x, y: p0.y + dy * 0.55 };
      var c2 = { x: Math.max(8, p3.x - 14), y: p3.y };

      function cubic(t) {
        var mt = 1 - t;
        var x = mt * mt * mt * p0.x + 3 * mt * mt * t * c1.x + 3 * mt * t * t * c2.x + t * t * t * p3.x;
        var y = mt * mt * mt * p0.y + 3 * mt * mt * t * c1.y + 3 * mt * t * t * c2.y + t * t * t * p3.y;
        var dx = 3 * mt * mt * (c1.x - p0.x) + 6 * mt * t * (c2.x - c1.x) + 3 * t * t * (p3.x - c2.x);
        var ddy = 3 * mt * mt * (c1.y - p0.y) + 6 * mt * t * (c2.y - c1.y) + 3 * t * t * (p3.y - c2.y);
        var deg = Math.atan2(ddy, dx) * 180 / Math.PI;
        if (!isFinite(deg)) { deg = 0; }
        return { x: x, y: y, deg: deg };
      }

      var frames = [];
      frames.push({ offset: 0, opacity: 0, transform: frameTransform(so.start.x, so.start.y, 0) });
      frames.push({ offset: 0.015, opacity: 1, transform: frameTransform(so.start.x + (so.end.x - so.start.x) * 0.0375, so.start.y, 0) });
      frames.push({ offset: SO_END, opacity: 1, transform: frameTransform(so.end.x, so.end.y, 0) });

      var steps = 12;
      for (var i = 1; i <= steps; i++) {
        var t = i / steps;
        var p = cubic(t);
        var off = SO_END + (TRANS_END - SO_END) * t;
        frames.push({ offset: off, opacity: 1, transform: frameTransform(p.x, p.y, p.deg) });
      }

      frames.push({ offset: NM_END, opacity: 1, transform: frameTransform(nm.end.x, nm.end.y, 0) });
      frames.push({ offset: 0.94, opacity: 0, transform: frameTransform(nm.end.x, nm.end.y, 0) });
      frames.push({ offset: 1, opacity: 0, transform: frameTransform(nm.end.x, nm.end.y, 0) });

      anim = arrow.animate(frames, {
        duration: CYCLE,
        iterations: Infinity,
        easing: 'linear'
      });
      anim.id = 'sb-route-arrow';
      box._routeArrowAnim = anim;

      // Keep the icon glows locked to the arrow timeline so they peak exactly
      // as the arrow reaches each boss/mini-event, even after a re-layout.
      anim.currentTime = phase;
      Array.prototype.forEach.call(box.querySelectorAll('.sb-hex-wrap, .sb-mini-ic'), function (icon) {
        if (!icon.getAnimations) { return; }
        icon.getAnimations().forEach(function (a) {
          if (a.animationName === 'sb-icon-glow') {
            a.currentTime = phase;
          }
        });
      });
      startStamp = performance.now() - phase;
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
