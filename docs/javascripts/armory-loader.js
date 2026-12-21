(function () {
  'use strict';
  var options = document.GW2A_EMBED_OPTIONS || {};
  if (/\/power-soulbeast-es(?:\/|$)/.test(window.location.pathname)) {
    options.lang = 'es';
    document.documentElement.lang = 'es';
  }
  document.GW2A_EMBED_OPTIONS = options;

  var pointer = { x: 0, y: 0 };
  var tooltipObserver = null;
  var tooltipResizeObserver = null;
  var tooltipFrame = 0;
  var observedTooltip = null;

  function positionTooltip() {
    tooltipFrame = 0;
    var tooltip = document.querySelector('.gw2a-tooltip-embed');
    if (!tooltip || !tooltip.offsetHeight) {
      if (tooltipResizeObserver) {
        tooltipResizeObserver.disconnect();
        tooltipResizeObserver = null;
      }
      observedTooltip = null;
      return;
    }

    if (observedTooltip !== tooltip) {
      observedTooltip = tooltip;
      if (tooltipResizeObserver) { tooltipResizeObserver.disconnect(); }
      if (window.ResizeObserver) {
        tooltipResizeObserver = new ResizeObserver(function () {
          positionTooltip();
        });
        tooltipResizeObserver.observe(tooltip);
      }
    }

    var height = tooltip.offsetHeight;
    var mount = tooltip.parentElement;
    var mountHeight = mount ? mount.offsetHeight : height;
    var mountTop = mount ? parseFloat(window.getComputedStyle(mount).top) || 0 : 0;
    var pinnedBottom = pointer.y + mountHeight + 10 > window.innerHeight;
    var mountTopNow = mountTop + (pinnedBottom ?
      window.innerHeight - mountHeight - 9 : pointer.y);
    var desiredTop = Math.max(8, pointer.y - height - 12);
    var shift = desiredTop - mountTopNow;
    tooltip.style.setProperty('--bld-tip-shift', shift.toFixed(2) + 'px');
    tooltip.classList.add('bld-tip-above');
  }

  function scheduleTooltipPosition() {
    if (tooltipFrame) { return; }
    tooltipFrame = window.requestAnimationFrame(positionTooltip);
  }

  function enableUpperTooltips() {
    window.addEventListener('mousemove', function (event) {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      if (document.querySelector('.gw2a-tooltip-embed')) {
        scheduleTooltipPosition();
      }
    }, { passive: true });
    window.addEventListener('resize', scheduleTooltipPosition);
    tooltipObserver = new MutationObserver(scheduleTooltipPosition);
    tooltipObserver.observe(document.body, { childList: true, subtree: true });
  }

  function loadEmbeds() {
    var pending = window.GW2A_EMBED_READY || [];
    Promise.all(pending).then(function () {
      var script = document.createElement('script');
      script.async = true;
      script.src = 'https://unpkg.com/armory-embeds@0.4.3/armory-embeds.js';
      script.onload = enableUpperTooltips;
      script.onerror = function () {
        console.error('Could not load the GW2 Armory embeds script.');
      };
      document.head.appendChild(script);
    }).catch(function (error) {
      console.error('Could not prepare GW2 Armory embeds.', error);
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadEmbeds, { once: true });
  } else {
    loadEmbeds();
  }
})();
