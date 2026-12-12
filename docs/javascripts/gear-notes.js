(function () {
  'use strict';

  function noteToggles() {
    return document.querySelectorAll('.gear-note-toggle');
  }

  function syncOpenState(except) {
    Array.prototype.forEach.call(noteToggles(), function (toggle) {
      if (toggle !== except) {
        toggle.checked = false;
      }
    });
    document.body.classList.toggle(
      'gear-note-open',
      !!document.querySelector('.gear-note-toggle:checked')
    );
  }

  document.addEventListener('change', function (event) {
    var target = event.target;
    if (!target || !target.classList || !target.classList.contains('gear-note-toggle')) {
      return;
    }
    syncOpenState(target.checked ? target : null);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' || event.key === 'Esc') {
      syncOpenState(null);
    }
  });
})();
