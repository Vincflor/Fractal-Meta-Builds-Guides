(function () {
  'use strict';
  var API = 'https://api.guildwars2.com/v2/';
  var PROF = { 1: 'Guardian', 2: 'Warrior', 3: 'Engineer', 4: 'Ranger', 5: 'Thief',
               6: 'Elementalist', 7: 'Mesmer', 8: 'Necromancer', 9: 'Revenant' };
  var SPEC_ART = {
    beastmastery: '../../assets/spec/beastmastery.png',
    skirmishing: '../../assets/spec/skirmishing.png',
    soulbeast: '../../assets/spec/soulbeast.png',
    explosives: '../../assets/spec/explosives.png',
    firearms: '../../assets/spec/firearms.png',
    scrapper: '../../assets/spec/scrapper.png'
  };
  function getJSON(path) {
    return fetch(API + path).then(function (r) {
      if (!r.ok) { throw new Error(path + ' ' + r.status); }
      return r.json();
    });
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function norm(o, kind) {
    return { title: o.name, armoryKind: kind, armoryId: o.id };
  }
  function img(url, entry, cls) {
    if (!url) { return ''; }
    if (entry.armoryKind && entry.armoryId) {
      return '<span class="bld-armory-icon' + (cls ? ' ' + cls : '') +
        '" data-armory-embed="' + esc(entry.armoryKind) + '" data-armory-ids="' +
        esc(entry.armoryId) + '" data-armory-size="' +
        (entry.armoryKind === 'traits' ? '128' : '42') + '" tabindex="0" aria-label="' +
        esc(entry.title) + '"><img src="' + esc(url) +
        '" alt="' + esc(entry.title) + '"></span>';
    }
    return '<img' + (cls ? ' class="' + cls + '"' : '') + ' src="' + esc(url) + '" alt="' +
      esc(entry.title) + '" title="' + esc(entry.title) + '">';
  }

  /* ---------- build code ---------- */
  function decode(code) {
    var m = /\[&([A-Za-z0-9+\/=]+)\]/.exec(code) || /^\s*([A-Za-z0-9+\/=]+)\s*$/.exec(code);
    if (!m) { return null; }
    var bin;
    try { bin = atob(m[1]); } catch (e) { return null; }
    var u = [], i;
    for (i = 0; i < bin.length; i++) { u.push(bin.charCodeAt(i)); }
    if (u[0] !== 0x0d || u.length < 28) { return null; }
    var out = { prof: u[1], specs: [], skills: [], pets: [] };
    for (i = 0; i < 3; i++) {
      var t = u[3 + i * 2];
      out.specs.push({ id: u[2 + i * 2], pick: [t & 3, (t >> 2) & 3, (t >> 4) & 3] });
    }
    for (i = 0; i < 5; i++) {
      var o = 8 + i * 4;
      out.skills.push(u[o] | (u[o + 1] << 8));
    }
    if (out.prof === 4 && u.length >= 32) {
      [u[28], u[29]].forEach(function (p) { if (p) { out.pets.push(p); } });
    }
    return out;
  }

  function byTier(list, tier) {
    return list.filter(function (t) { return t.tier === tier; })
      .sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
  }
  function lookup(list, id) {
    for (var i = 0; i < list.length; i++) { if (list[i].id === id) { return list[i]; } }
    return null;
  }

  function loadAll(d) {
    var prof = PROF[d.prof];
    if (!prof) { return Promise.reject(new Error('profession')); }
    var specIds = d.specs.map(function (s) { return s.id; }).filter(Boolean);
    var pSpecs = specIds.length ? getJSON('specializations?ids=' + specIds.join(',')) : Promise.resolve([]);
    var pProf = Promise.all([
      getJSON('professions/' + prof + '?v=latest').catch(function () { return {}; }),
      getJSON('professions/' + prof).catch(function () { return {}; })
    ]).then(function (r) {
      return { skills_by_palette: (r[0].skills_by_palette || []).concat(r[1].skills_by_palette || []) };
    });
    var pPets = d.pets.length ? getJSON('pets?ids=' + d.pets.join(',')) : Promise.resolve([]);
    var pTraits = pSpecs.then(function (specs) {
      var ids = [];
      specs.forEach(function (s) { ids = ids.concat(s.minor_traits || [], s.major_traits || []); });
      return ids.length ? getJSON('traits?ids=' + ids.join(',')) : [];
    });
    var pSkills = pProf.then(function (p) {
      var map = {};
      p.skills_by_palette.forEach(function (pair) { map[pair[0]] = pair[1]; });
      var ids = d.skills.map(function (pal) { return map[pal]; }).filter(Boolean);
      d.skillIds = d.skills.map(function (pal) { return map[pal] || 0; });
      if (document.querySelector('.rotation-relic-firework-skills') && ids.indexOf(12491) < 0) {
        ids.push(12491);
      }
      return ids.length ? getJSON('skills?ids=' + ids.join(',')) : [];
    });
    return Promise.all([pSpecs, pTraits, pSkills, pPets]).then(function (r) {
      return { specs: r[0], traits: r[1], skills: r[2], pets: r[3] };
    });
  }

  /* ---------- rendering ---------- */
  function render(d, data) {
    var h = '';
    var skillImgs = d.skillIds.map(function (id) {
      var s = lookup(data.skills, id);
      return s ? img(s.icon, norm(s, 'skills')) : '<span class="bld-ph"></span>';
    }).join('');
    h += '<div class="bld-bar"><div class="bld-icons">' + skillImgs + '</div><div class="bld-label">Skills</div></div>';

    if (data.pets.length) {
      var petImgs = '';
      d.pets.forEach(function (id, idx) {
        if (idx > 0) { petImgs += '<span class="bld-swap">&#8644;</span>'; }
        var p = lookup(data.pets, id);
        if (p) { petImgs += img(p.icon, { title: p.name }); }
      });
      h += '<div class="bld-bar bld-pets"><div class="bld-icons">' + petImgs +
        '</div><div class="bld-label">Pets</div></div>';
    }

    d.specs.forEach(function (sel, n) {
      var spec = lookup(data.specs, sel.id);
      if (!spec) { return; }
      var minorIds = spec.minor_traits || [], majorIds = spec.major_traits || [];
      var minors = [], majors = [];
      data.traits.forEach(function (t) {
        if (minorIds.indexOf(t.id) > -1) { minors.push(t); }
        else if (majorIds.indexOf(t.id) > -1) { majors.push(t); }
      });
      minors.sort(function (a, b) { return a.tier - b.tier; });
      var art = SPEC_ART[String(spec.name || '').toLowerCase()] || spec.background || '';
      if (art && art.indexOf('://') < 0) { art = new URL(art, location.href).href; }
      var style = art ? ' style="--art: url(' + esc(art) + ')"' : '';
      h += '<div class="bld-line tl-' + (n + 1) + (art ? ' has-art' : '') + '"' + style + '>';
      if (art) {
        h += '<div class="bld-art" aria-hidden="true">' +
          '<span class="bld-art-tt" data-armory-embed="specializations" ' +
          'data-armory-ids="' + esc(spec.id) + '"></span></div>';
      }
      h += '<div class="bld-traits">';
      for (var tier = 1; tier <= 3; tier++) {
        var mi = minors[tier - 1];
        h += '<div class="bld-tier">';
        h += '<div class="bld-minor">' + (mi ? img(mi.icon, norm(mi, 'traits')) : '') + '</div>';
        h += '<div class="bld-col">';
        byTier(majors, tier).forEach(function (t, row) {
          h += img(t.icon, norm(t, 'traits'), sel.pick[tier - 1] === row + 1 ? 'sel' : '');
        });
        h += '</div>';
        h += '</div>';
      }
      h += '</div>';
      h += '</div>';
    });
    return h;
  }

  function moveBars(root, data) {
    var bar = root.querySelector('.bld-bar:not(.bld-pets)');
    var pets = root.querySelector('.bld-pets');
    var sSlot = document.querySelector('.bld-slot-skills');
    var pSlot = document.querySelector('.bld-slot-pets');
    var dragonhunterSkills = document.querySelector('.rotation-relic-dh-skills');
    var fireworkSkills = document.querySelector('.rotation-relic-firework-skills');
    var bloodstoneSkills = document.querySelector('.rotation-relic-bloodstone-skills');
    if (bar && dragonhunterSkills && fireworkSkills) {
      dragonhunterSkills.appendChild(bar.cloneNode(true));
      var fireworkBar = bar.cloneNode(true);
      var frostTrap = fireworkBar.querySelector('.bld-armory-icon[data-armory-ids="12492"]');
      var signet = lookup(data.skills, 12491);
      if (frostTrap && signet) {
        frostTrap.outerHTML = img(signet.icon, norm(signet, 'skills'));
      }
      fireworkSkills.appendChild(fireworkBar);
    }
    if (bar && bloodstoneSkills) {
      bloodstoneSkills.appendChild(bar.cloneNode(true));
    }
    if (bar && sSlot) { sSlot.appendChild(bar); }
    if (pets && pSlot) { pSlot.appendChild(pets); }
  }

  function run(el) {
    var d = decode(el.getAttribute('data-build') || '');
    if (!d) {
      el.innerHTML = '<div class="bld-msg">Paste your in-game build code into <code>data-build</code> to show the build here.</div>';
      return Promise.resolve();
    }
    el.innerHTML = '<div class="bld-msg">Loading build\u2026</div>';
    return loadAll(d).then(function (data) {
      el.innerHTML = render(d, data);
      moveBars(el, data);
    }).catch(function () {
      el.innerHTML = '<div class="bld-msg">Could not load the build from the game data.</div>';
    });
  }

  function legacyCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-9999px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } finally {
      document.body.removeChild(area);
    }
    if (!ok) { throw new Error('copy failed'); }
  }

  function copyText(text) {
    return new Promise(function (resolve, reject) {
      function fallback() {
        try {
          legacyCopy(text);
          resolve();
        } catch (e) {
          reject(e);
        }
      }
      if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(resolve, fallback);
      } else {
        fallback();
      }
    });
  }

  function initTemplateButtons() {
    var buttons = document.querySelectorAll('.bld-template-btn');
    Array.prototype.forEach.call(buttons, function (btn) {
      var label = btn.querySelector('.bld-template-label');
      var defaultLabel = label ? label.textContent : '';
      var copiedLabel = btn.getAttribute('data-copied-label') || 'Copied!';
      var failedLabel = btn.getAttribute('data-failed-label') || 'Copy failed';
      var timer = 0;
      function resetLabel() {
        btn.classList.remove('is-copied');
        if (label) { label.textContent = defaultLabel; }
      }
      btn.addEventListener('click', function () {
        var source = document.querySelector('.bld-auto[data-build]');
        var code = source ? source.getAttribute('data-build') : '';
        if (!code) { return; }
        copyText(code).then(function () {
          btn.classList.add('is-copied');
          if (label) { label.textContent = copiedLabel; }
          clearTimeout(timer);
          timer = setTimeout(resetLabel, 1600);
        }).catch(function () {
          btn.classList.remove('is-copied');
          if (label) { label.textContent = failedLabel; }
          clearTimeout(timer);
          timer = setTimeout(resetLabel, 1600);
        });
      });
    });
  }

  function init() {
    initTemplateButtons();
    var els = document.querySelectorAll('[data-build]');
    var pending = [];
    for (var i = 0; i < els.length; i++) { pending.push(run(els[i])); }
    (window.GW2A_EMBED_READY = window.GW2A_EMBED_READY || []).push(Promise.all(pending));
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); }
  else { init(); }
})();
