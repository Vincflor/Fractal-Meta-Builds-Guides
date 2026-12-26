(function () {
  'use strict';

  var THRESHOLD = 0.5;

  function init() {
    var nav = document.querySelector('.build-menu__tabs');
    var article = document.querySelector('.md-content__inner');
    if (!nav || !article) { return; }

    var links = Array.prototype.slice.call(
      nav.querySelectorAll('.build-menu__tab[href^="#"]')
    );
    var entries = [];
    Array.prototype.forEach.call(links, function (link) {
      var id = link.hash ? decodeURIComponent(link.hash.slice(1)) : '';
      var heading = id ? document.getElementById(id) : null;
      if (!heading || !article.contains(heading)) { return; }
      entries.push({
        link: link,
        heading: heading,
        level: parseInt(heading.tagName.charAt(1), 10) || 2
      });
    });
    if (!entries.length) { return; }

    var headings = Array.prototype.slice.call(
      article.querySelectorAll('h1, h2, h3, h4, h5, h6')
    );
    var desired;
    var frame = 0;
    var applying = false;

    function currentSection() {
      var vh = window.innerHeight || document.documentElement.clientHeight;
      var last = article.lastElementChild;
      var contentEnd = last ?
        last.getBoundingClientRect().bottom :
        article.getBoundingClientRect().bottom;
      var bestLink = null;
      var bestRatio = THRESHOLD;

      entries.forEach(function (entry) {
        var start = entry.heading.getBoundingClientRect().top;
        var end = contentEnd;
        var idx = headings.indexOf(entry.heading);
        for (var i = idx + 1; i < headings.length; i++) {
          var other = headings[i];
          var level = parseInt(other.tagName.charAt(1), 10) || 0;
          if (level <= entry.level) {
            end = other.getBoundingClientRect().top;
            break;
          }
        }
        if (end <= start) { return; }
        var visible = Math.min(end, vh) - Math.max(start, 0);
        if (visible <= 0) { return; }
        var ratio = visible / (end - start);
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestLink = entry.link;
        }
      });
      return bestLink;
    }

    function applyActive(link) {
      applying = true;
      links.forEach(function (item) {
        var active = item === link;
        if (item.classList.contains('is-active') !== active) {
          item.classList.toggle('is-active', active);
        }
        if (active) {
          item.setAttribute('aria-current', 'location');
        } else {
          item.removeAttribute('aria-current');
        }
      });
      applying = false;
    }

    function update() {
      frame = 0;
      var next = currentSection();
      if (next === desired) { return; }
      desired = next;
      applyActive(desired);
    }

    function scheduleUpdate() {
      if (frame) { return; }
      frame = window.requestAnimationFrame(update);
    }

    /* Material's scroll spy marks the last heading passed the top of the
       viewport. Re-assert our >50%-visible section whenever it edits a class. */
    var observer = new MutationObserver(function () {
      if (applying || desired === undefined) { return; }
      applyActive(desired);
    });
    observer.observe(nav, {
      attributes: true,
      attributeFilter: ['class'],
      subtree: true
    });

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('load', scheduleUpdate);
    window.addEventListener('hashchange', scheduleUpdate);
    if (window.ResizeObserver) {
      var resizeObserver = new ResizeObserver(scheduleUpdate);
      resizeObserver.observe(article);
    }

    update();
    scheduleUpdate();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
