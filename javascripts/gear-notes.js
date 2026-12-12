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
        close(btn);
      } else {
        open(btn);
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
