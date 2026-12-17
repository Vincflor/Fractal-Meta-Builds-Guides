(function () {
  'use strict';

  var GAP = 8;

  function panelFor(btn) {
    return document.getElementById(btn.getAttribute('data-note-panel'));
  }

  function buttonFor(panel) {
    if (!panel || !panel.id) {
      return null;
    }
    return document.querySelector('.gear-note-btn[data-note-panel="' + panel.id + '"]');
  }

  function position(btn, panel) {
    var rect = btn.getBoundingClientRect();
    var vw = document.documentElement.clientWidth;
    var vh = document.documentElement.clientHeight;
    var width = panel.offsetWidth;
    var height = panel.offsetHeight;

    var left = rect.left + rect.width / 2 - width / 2;
    left = Math.min(left, vw - width - GAP);
    left = Math.max(left, GAP);

    var above = rect.top - height - GAP;
    var below = rect.bottom + GAP;
    var top;
    if (above >= GAP) {
      top = above;
    } else if (below + height <= vh - GAP) {
      top = below;
    } else {
      top = Math.max(GAP, vh - height - GAP);
    }

    panel.style.left = Math.round(left) + 'px';
    panel.style.top = Math.round(top) + 'px';
  }

  function open(btn) {
    var panel = panelFor(btn);
    if (!panel) {
      return;
    }
    panel.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    position(btn, panel);
  }

  function close(btn) {
    var panel = panelFor(btn);
    if (!panel) {
      return;
    }
    panel.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    btn.removeAttribute('data-pinned');
  }

  function closePanel(panel) {
    var btn = buttonFor(panel);
    if (btn) {
      close(btn);
    } else if (panel) {
      panel.hidden = true;
    }
  }

  function closeAll() {
    Array.prototype.forEach.call(
      document.querySelectorAll('.gear-note-btn[aria-expanded="true"]'),
      close
    );
  }

  /* Hover opens a note; it stays open while the pointer is over the button or panel. */
  var hoverTimers = {};

  function cancelHoverClose(panel) {
    if (!panel || !hoverTimers[panel.id]) {
      return;
    }
    window.clearTimeout(hoverTimers[panel.id]);
    delete hoverTimers[panel.id];
  }

  function scheduleHoverClose(btn) {
    var panel = panelFor(btn);
    if (!panel) {
      return;
    }
    cancelHoverClose(panel);
    hoverTimers[panel.id] = window.setTimeout(function () {
      delete hoverTimers[panel.id];
      if (btn.getAttribute('aria-expanded') === 'true' &&
          btn.getAttribute('data-pinned') !== 'true') {
        close(btn);
      }
    }, 350);
  }

  function hoverOpen(btn) {
    var panel = panelFor(btn);
    if (!panel) {
      return;
    }
    cancelHoverClose(panel);
    if (btn.getAttribute('aria-expanded') !== 'true') {
      open(btn);
    }
  }

  Array.prototype.forEach.call(document.querySelectorAll('.gear-note-btn'), function (btn) {
    btn.addEventListener('mouseenter', function () { hoverOpen(btn); });
    btn.addEventListener('mouseleave', function () { scheduleHoverClose(btn); });
    btn.addEventListener('focus', function () { hoverOpen(btn); });
  });
  Array.prototype.forEach.call(document.querySelectorAll('.gear-note-panel'), function (panel) {
    panel.addEventListener('mouseenter', function () { cancelHoverClose(panel); });
    panel.addEventListener('mouseleave', function () {
      var btn = buttonFor(panel);
      if (btn) {
        scheduleHoverClose(btn);
      }
    });
  });

  function reposition() {
    Array.prototype.forEach.call(
      document.querySelectorAll('.gear-note-btn[aria-expanded="true"]'),
      function (btn) {
        var panel = panelFor(btn);
        if (panel && !panel.hidden) {
          position(btn, panel);
        }
      }
    );
  }

  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!target || !target.closest) {
      return;
    }

    var closeBtn = target.closest('.gear-note-panel-close');
    if (closeBtn) {
      event.preventDefault();
      closePanel(closeBtn.closest('.gear-note-panel'));
      return;
    }

    var btn = target.closest('.gear-note-btn');
    if (btn) {
      event.preventDefault();
      event.stopPropagation();
      if (btn.getAttribute('aria-expanded') === 'true') {
        if (btn.getAttribute('data-pinned') === 'true') {
          close(btn);
        } else {
          btn.setAttribute('data-pinned', 'true');
        }
      } else {
        open(btn);
        btn.setAttribute('data-pinned', 'true');
      }
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' || event.key === 'Esc') {
      closeAll();
    }
  });

  document.addEventListener('change', function (event) {
    var target = event.target;
    if (target && /^gt[1-4]$/.test(target.id || '')) {
      closeAll();
    }
  });

  var frame = null;
  function queueReposition(ev) {
    if (ev && ev.target && ev.target.closest && ev.target.closest('.gear-note-panel')) {
      return;
    }
    if (frame) {
      return;
    }
    frame = window.requestAnimationFrame(function () {
      frame = null;
      reposition();
    });
  }

  window.addEventListener('scroll', queueReposition, true);
  window.addEventListener('resize', queueReposition);
  window.addEventListener('load', reposition);
})();
