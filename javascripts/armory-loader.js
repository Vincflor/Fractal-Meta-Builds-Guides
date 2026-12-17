(function () {
  'use strict';
  var pointer = { x: 0, y: 0 };
  var tooltipObserver = null;
  var tooltipResizeObserver = null;
  var tooltipFrame = 0;

  function positionTooltip() {
    tooltipFrame = 0;
    var tooltip = document.querySelector('.gw2a-tooltip-embed');
    var mount = tooltip && tooltip.parentElement;
    if (!tooltip || !mount || !tooltip.offsetHeight) { return; }

    var width = tooltip.offsetWidth;
    var height = tooltip.offsetHeight;
    var left = pointer.x + width + 10 > window.innerWidth ?
      window.innerWidth - width - 8 : pointer.x;
    var top = pointer.y - height - 12;
    if (top < 8) { top = pointer.y + 16; }
    if (top + height > window.innerHeight - 8) {
      top = Math.max(8, window.innerHeight - height - 8);
    }

    left = Math.max(8, left);
    var mountStyle = window.getComputedStyle(mount);
    left -= parseFloat(mountStyle.left) || 0;
    top -= parseFloat(mountStyle.top) || 0;
    mount.style.transform = 'translate3d(' + left + 'px,' +
      top + 'px,0)';
    if (tooltipResizeObserver) { tooltipResizeObserver.disconnect(); }
    if (window.ResizeObserver) {
      tooltipResizeObserver = new ResizeObserver(function () {
        scheduleTooltipPosition();
      });
      tooltipResizeObserver.observe(tooltip);
    }
  }

  function scheduleTooltipPosition() {
    if (tooltipFrame) { return; }
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(positionTooltip);
    });
    tooltipFrame = 1;
  }

  function enableUpperTooltips() {
    window.addEventListener('mousemove', function (event) {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      scheduleTooltipPosition();
    });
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
