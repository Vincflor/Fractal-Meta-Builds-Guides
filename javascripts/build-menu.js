(function () {
  'use strict';

  function init() {
    var nav = document.querySelector('.build-menu');
    if (!nav) { return; }
    var input = nav.querySelector('.build-menu__search');
    if (!input) { return; }

    var categories = Array.prototype.slice.call(
      nav.querySelectorAll('.build-menu__cat')
    );

    function applyFilter() {
      var query = input.value.trim().toLowerCase();

      categories.forEach(function (category) {
        var matches = 0;
        var items = category.querySelectorAll('[data-build-menu-item]');

        Array.prototype.forEach.call(items, function (item) {
          var name = item.querySelector('.build-menu__name');
          var text = name ? name.textContent.toLowerCase() : '';
          var match = !query || text.indexOf(query) !== -1;
          item.hidden = !match;
          var tabs = item.nextElementSibling;
          if (tabs && tabs.classList.contains('build-menu__tabs')) {
            tabs.hidden = !match;
          }
          if (match) { matches++; }
        });

        if (query) {
          category.hidden = matches === 0;
          category.open = matches > 0;
        } else {
          category.hidden = false;
          category.open = category.dataset.defaultOpen === 'true';
        }
      });
    }

    input.addEventListener('input', applyFilter);
    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && input.value) {
        input.value = '';
        applyFilter();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
