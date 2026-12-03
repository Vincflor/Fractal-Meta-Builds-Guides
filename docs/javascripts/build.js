(function () {
  'use strict';
  var API = 'https://api.guildwars2.com/v2/';
  var PROF = { 1: 'Guardian', 2: 'Warrior', 3: 'Engineer', 4: 'Ranger', 5: 'Thief',
               6: 'Elementalist', 7: 'Mesmer', 8: 'Necromancer', 9: 'Revenant' };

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
  function img(url, name, cls) {
    if (!url) { return ''; }
    return '<img' + (cls ? ' class="' + cls + '"' : '') + ' src="' + esc(url) + '" alt="' +
      esc(name) + '" title="' + esc(name) + '">';
  }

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

  function loadAll(d) {
    var prof = PROF[d.prof];
    if (!prof) { return Promise.reject(new Error('profession')); }
    var specIds = d.specs.map(function (s) { return s.id; }).filter(Boolean);
    var pSpecs = specIds.length ? getJSON('specializations?ids=' + specIds.join(',')) : Promise.resolve([]);
    var pProf = Promise.all([
      getJSON('professions/' + prof + '?v=latest').catch(function () { return {}; }),
      getJSON('professions/' + prof).catch(function () { return {}; })
    ]).then(function (r) {
      var all = (r[0].skills_by_palette || []).concat(r[1].skills_by_palette || []);
      return { skills_by_palette: all };
    });
    var pPets = d.pets.length ? getJSON('pets?ids=' + d.pets.join(',')) : Promise.resolve([]);

    var pTraits = pSpecs.then(function (specs) {
      var ids = [];
      specs.forEach(function (s) { ids = ids.concat(s.minor_traits || [], s.major_traits || []); });
      return ids.length ? getJSON('traits?ids=' + ids.join(',')) : [];
    });
    var pSkills = pProf.then(function (p) {
      var map = {};
      (p.skills_by_palette || []).forEach(function (pair) { map[pair[0]] = pair[1]; });
      var ids = d.skills.map(function (pal) { return map[pal]; }).filter(Boolean);
      d.skillIds = d.skills.map(function (pal) { return map[pal] || 0; });
      return ids.length ? getJSON('skills?ids=' + ids.join(',')) : [];
    });
    return Promise.all([pSpecs, pTraits, pSkills, pPets]).then(function (r) {
      return { specs: r[0], traits: r[1], skills: r[2], pets: r[3] };
    });
  }

  function lookup(list, id) {
    for (var i = 0; i < list.length; i++) { if (list[i].id === id) { return list[i]; } }
    return null;
  }

  function render(d, data) {
    var h = '';
    var skillImgs = d.skillIds.map(function (id) {
      var s = lookup(data.skills, id);
      return s ? img(s.icon, s.name) : '<span class="bld-ph"></span>';
    }).join('');
    h += '<div class="bld-bar"><div class="bld-icons">' + skillImgs + '</div><div class="bld-label">Skills</div></div>';

    if (data.pets.length) {
      var petImgs = d.pets.map(function (id) {
        var p = lookup(data.pets, id);
        return p ? img(p.icon, p.name) : '';
      }).join('');
      h += '<div class="bld-bar bld-pets"><div class="bld-icons">' + petImgs +
        '<span class="bld-swap">&#8644;</span></div><div class="bld-label">Pets</div></div>';
    }

    d.specs.forEach(function (sel, n) {
      var spec = lookup(data.specs, sel.id);
      if (!spec) { return; }
      var traits = [];
      (spec.minor_traits || []).concat(spec.major_traits || []).forEach(function (id) {
        var t = lookup(data.traits, id);
        if (t) { traits.push(t); }
      });
      var minors = traits.filter(function (t) { return (spec.minor_traits || []).indexOf(t.id) > -1; })
        .sort(function (a, b) { return a.tier - b.tier; });
      var majors = traits.filter(function (t) { return (spec.major_traits || []).indexOf(t.id) > -1; });
      var style = '';
      if (spec.background) {
        style = ' style="background-image: linear-gradient(90deg, rgba(0,0,0,.6), rgba(0,0,0,0) 65%), url(' +
          esc(spec.background) + '); background-size: cover; background-position: center; background-blend-mode: normal, screen;"';
      }
      h += '<div class="bld-line tl-' + (n + 1) + '"' + style + '>';
      h += '<div class="bld-hex">' + img(spec.icon, spec.name) + '</div>';
      for (var tier = 1; tier <= 3; tier++) {
        var mi = minors[tier - 1];
        h += '<div class="bld-minor light">' + (mi ? img(mi.icon, mi.name) : '') + '</div>';
        h += '<div class="bld-col">';
        byTier(majors, tier).forEach(function (t, row) {
          h += img(t.icon, t.name, sel.pick[tier - 1] === row + 1 ? 'sel' : '');
        });
        h += '</div>';
      }
      h += '</div>';
    });
    return h;
  }

  function run(el) {
    var code = el.getAttribute('data-build') || '';
    var d = decode(code);
    if (!d) {
      el.innerHTML = '<div class="bld-msg">Paste your in-game build code into <code>data-build</code> to show the build here.</div>';
      return;
    }
    el.innerHTML = '<div class="bld-msg">Loading build\u2026</div>';
    loadAll(d).then(function (data) {
      el.innerHTML = render(d, data);
    }).catch(function () {
      el.innerHTML = '<div class="bld-msg">Could not load the build from the game data.</div>';
    });
  }

  function init() {
    var els = document.querySelectorAll('[data-build]');
    for (var i = 0; i < els.length; i++) { run(els[i]); }
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); }
  else { init(); }
})();
