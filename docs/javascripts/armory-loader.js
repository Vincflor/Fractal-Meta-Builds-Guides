(function () {
  'use strict';
  function loadEmbeds() {
    var pending = window.GW2A_EMBED_READY || [];
    Promise.all(pending).then(function () {
      var script = document.createElement('script');
      script.async = true;
      script.src = 'https://unpkg.com/armory-embeds@0.4.3/armory-embeds.js';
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
