(function () {
  'use strict';

  var DURATION = 150;
  var EASING = 'ease-out';

  var GROUPS = [
    {
      selector: 'input[name="gear-tab"]',
      panels: function (input) {
        var panel = document.getElementById('gp' + input.id.replace(/^gt/, ''));
        return panel ? [panel] : [];
      }
    },
    {
      selector: 'input[name="rotation-relic"]',
      panels: function (input) {
        var suffix = input.id.replace(/^rotation-relic-/, '');
        var out = [];
        var bar = document.querySelector('.rotation-relic-' + suffix + '-skills');
        var rotation = document.querySelector('.rotation-' + suffix + '-rotation');
        if (bar) { out.push(bar); }
        if (rotation) { out.push(rotation); }
        return out;
      }
    },
    {
      selector: 'input[name="rotation-preset"]',
      panels: function (input) {
        var suffix = input.id.replace(/^rotation-/, '');
        var panel = document.querySelector('.rotation-preset-' + suffix);
        return panel ? [panel] : [];
      }
    }
  ];

  function stopAnim(el, prop) {
    if (el && el[prop]) {
      try { el[prop].cancel(); } catch (e) {}
      el[prop] = null;
    }
  }

  function cleanupLeave(el) {
    if (!el) { return; }
    stopAnim(el, '_tabLeaveAnim');
    el.classList.remove('tab-panel-leaving');
    el.style.top = '';
  }

  function cleanupEnter(el) {
    if (!el) { return; }
    stopAnim(el, '_tabEnterAnim');
  }

  function animateLeave(el, reference) {
    if (!el) { return; }
    cleanupLeave(el);
    cleanupEnter(el);
    if (!el.animate) { return; }
    el.classList.add('tab-panel-leaving');
    var top = 0;
    if (reference && reference.parentNode === el.parentNode) {
      var parent = el.parentNode;
      if (parent && parent.getBoundingClientRect && reference.getBoundingClientRect) {
        top = reference.getBoundingClientRect().top - parent.getBoundingClientRect().top;
      }
    }
    el.style.top = Math.max(0, Math.round(top)) + 'px';
    var anim = el.animate(
      [
        { opacity: 1, transform: 'translateY(0)' },
        { opacity: 0, transform: 'translateY(4px)' }
      ],
      { duration: DURATION, easing: EASING }
    );
    el._tabLeaveAnim = anim;
    anim.onfinish = function () {
      if (el._tabLeaveAnim === anim) {
        el._tabLeaveAnim = null;
        el.classList.remove('tab-panel-leaving');
        el.style.top = '';
      }
    };
  }

  function animateEnter(el) {
    if (!el) { return; }
    cleanupEnter(el);
    cleanupLeave(el);
    if (!el.animate) { return; }
    var anim = el.animate(
      [
        { opacity: 0, transform: 'translateY(-4px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ],
      { duration: DURATION, easing: EASING }
    );
    el._tabEnterAnim = anim;
    anim.onfinish = function () {
      if (el._tabEnterAnim === anim) {
        el._tabEnterAnim = null;
      }
    };
  }

  function initGroup(group) {
    var inputs = Array.prototype.slice.call(document.querySelectorAll(group.selector));
    if (inputs.length < 2) { return; }
    var active = null;
    inputs.forEach(function (input) {
      if (input.checked) { active = input; }
      input.addEventListener('change', function () {
        if (!input.checked) { return; }
        var previous = active;
        active = input;
        if (!previous || previous === input) { return; }
        var oldPanels = group.panels(previous);
        var newPanels = group.panels(input);
        newPanels.forEach(function (panel, index) {
          var oldPanel = oldPanels[index];
          if (oldPanel && oldPanel !== panel) {
            animateLeave(oldPanel, panel);
          }
        });
        newPanels.forEach(animateEnter);
      });
    });
  }

  function syncRadioGroup(inputs, prefix, panelFor) {
    var list = Array.prototype.slice.call(inputs);
    if (!list.length) { return; }
    var count = list.length;
    function sync() {
      list.forEach(function (input) {
        var suffix = input.id.replace(prefix, '');
        var panel = panelFor(suffix);
        if (panel) { panel.style.display = input.checked ? 'block' : 'none'; }
        var label = document.querySelector('label[for="' + input.id + '"]');
        if (label && count > 1) {
          label.classList.toggle('is-active', input.checked);
        }
      });
    }
    list.forEach(function (input) {
      input.addEventListener('change', function () { if (input.checked) { sync(); } });
    });
    sync();
  }

  function init() {
    GROUPS.forEach(initGroup);
    syncRadioGroup(
      document.querySelectorAll('input[name="gear-tab"]'),
      /^gt/,
      function (suffix) {
        return document.getElementById('gp' + suffix);
      }
    );
    syncRadioGroup(
      document.querySelectorAll('input[name="rotation-relic"]'),
      /^rotation-relic-/,
      function (suffix) {
        return document.querySelector('.rotation-relic-bar.rotation-relic-' + suffix + '-skills') ||
          document.querySelector('.rotation-relic-' + suffix + '-skills');
      }
    );
    /* Rotations are separate elements; sync them with the same selected input. */
    var relics = Array.prototype.slice.call(document.querySelectorAll('input[name="rotation-relic"]'));
    function syncRotations() {
      relics.forEach(function (input) {
        var suffix = input.id.replace(/^rotation-relic-/, '');
        var rotation = document.querySelector('.rotation-' + suffix + '-rotation');
        if (rotation) {
          rotation.style.display = (relics.length > 1 && !input.checked) ? 'none' : '';
        }
      });
    }
    relics.forEach(function (input) {
      input.addEventListener('change', function () { if (input.checked) { syncRotations(); } });
    });
    syncRotations();
    syncRadioGroup(
      document.querySelectorAll('input[name="rotation-preset"]'),
      /^rotation-/,
      function (suffix) {
        return document.querySelector('.rotation-preset-' + suffix);
      }
    );
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
