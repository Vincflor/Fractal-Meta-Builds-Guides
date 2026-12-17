(function () {
  'use strict';
  var API = 'https://api.guildwars2.com/v2/';
  var PROF = { 1: 'Guardian', 2: 'Warrior', 3: 'Engineer', 4: 'Ranger', 5: 'Thief',
               6: 'Elementalist', 7: 'Mesmer', 8: 'Necromancer', 9: 'Revenant' };
  /* Banner art cropped to the artwork itself (the API files include a flat empty right side). */
  var SPEC_ART = {
    32: '../../assets/spec/beastmastery.png?v=2',
    30: '../../assets/spec/skirmishing.png?v=2',
    55: '../../assets/spec/soulbeast.png?v=2'
  };
  /* Per-spec fine-tune: where the art sits inside the big hex badge. */
  var SPEC_ART_POS = { 55: '7% 85%' };
  var REG = {};          // tooltip data, keyed by data-bt
  var counter = 0;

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
  function clean(s) {
    s = String(s == null ? '' : s).replace(/<\/?c(=[^>]*)?>/gi, '').replace(/<br\s*\/?>/gi, '\n');
    return esc(s).replace(/\n/g, '<br>');
  }

  /* ---------- tooltip content ---------- */
  var ATTR_NAMES = {
    CritDamage: 'Ferocity', BoonDuration: 'Concentration', ConditionDuration: 'Expertise',
    Healing: 'Healing Power', ConditionDamage: 'Condition Damage'
  };
  function attrFact(text, f) {
    var name = f.target ? (ATTR_NAMES[f.target] || f.target) : '';
    if (text) { return text + ': ' + f.value; }
    return '+' + f.value + (name ? ' ' + name : '');
  }
  function factText(f) {
    var t = f.text || '';
    switch (f.type) {
      case 'Range': return 'Range: ' + f.value;
      case 'Recharge': return 'Recharge: ' + f.value + 's';
      case 'Time':
      case 'Duration': return t + ': ' + f.duration + 's';
      case 'Number': return t + ': ' + f.value;
      case 'Distance':
      case 'Radius': return t + ': ' + f.distance;
      case 'Percent': return t + ': ' + f.percent + '%';
      case 'Damage': return t + ': ' + f.hit_count + '\u00d7';
      case 'AttributeAdjust': return attrFact(t, f);
      case 'ComboField': return 'Combo Field: ' + f.field_type;
      case 'ComboFinisher': return 'Combo Finisher: ' + f.finisher_type;
      case 'Buff':
      case 'PrefixedBuff':
        return (f.apply_count > 1 ? f.apply_count + 'x ' : '') + (f.status || t) +
          (f.duration ? ' (' + f.duration + 's)' : '') + (f.description ? ': ' + f.description : '');
      default: return t || f.type;
    }
  }
  /* Extra facts for traits whose API data is too terse to be useful. */
  var TRAIT_EXTRA = {
    'go for the throat': [
      { text: 'Casts Lesser “Sic ’Em!” (8s): your pet rushes the foe and you deal increased damage.' },
      { text: '10s recharge.' }
    ],
    'elevated bond': [
      { text: 'While merged, you gain your pet’s archetype bonus and its beast skills.' }
    ],
    'apex predator': [
      { text: 'Striking with a merged skill triggers a 6-strike frenzy.' },
      { text: 'Beast skills trigger a stronger 9-strike frenzy.' }
    ]
  };
  function norm(o) {
    var recharge = null, facts = [];
    (o.facts || []).forEach(function (f) {
      if (f.type === 'Recharge' && recharge === null) { recharge = f.value; return; }
      facts.push({ icon: f.icon, text: factText(f) });
    });
    var extra = TRAIT_EXTRA[String(o.name || '').toLowerCase()];
    if (extra) { extra.forEach(function (f) { facts.push({ text: f.text }); }); }
    var seen = {};
    facts = facts.filter(function (f) {
      if (seen[f.text]) { return false; }
      seen[f.text] = 1;
      return true;
    });
    return { title: o.name, desc: o.description, recharge: recharge, facts: facts };
  }
  var CLOCK = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.3" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 4.3V8l2.7 1.7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function descHtml(desc) {
    var parts = String(desc || '').split(/\n+|<br\s*\/?>/i).map(function (s) { return s.trim(); }).filter(Boolean);
    if (!parts.length) { return ''; }
    var h = '<div class="gw2-tip-desc">' + clean(parts[0]) + '</div>';
    if (parts.length > 1) {
      h += '<div class="gw2-tip-note">' + clean(parts.slice(1).join('\n')) + '</div>';
    }
    return h;
  }
  function tipHtml(e) {
    var h = '<div class="gw2-tip-head"><span class="gw2-tip-title">' + esc(e.title) + '</span>';
    if (e.recharge !== null && e.recharge !== undefined) {
      var rech = String(e.recharge);
      if (!/[a-z%]/i.test(rech)) { rech += 's'; }
      h += '<span class="gw2-tip-rech">' + CLOCK + esc(rech) + '</span>';
    }
    h += '</div>';
    if (e.meta) { h += '<div class="gw2-tip-meta">' + esc(e.meta) + '</div>'; }
    if (e.desc) { h += descHtml(e.desc); }
    if (e.facts && e.facts.length) {
      h += '<ul class="gw2-tip-facts">';
      e.facts.forEach(function (f) {
        h += '<li>' + (f.icon ? '<img src="' + esc(f.icon) + '" alt="">' : '') +
          '<span>' + clean(f.text) + '</span></li>';
      });
      h += '</ul>';
    }
    return h;
  }
  function img(url, entry, cls) {
    if (!url) { return ''; }
    var key = 'b' + (++counter);
    REG[key] = entry;
    return '<img' + (cls ? ' class="' + cls + '"' : '') + ' src="' + esc(url) + '" alt="' +
      esc(entry.title) + '" data-bt="' + key + '" tabindex="0">';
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
      return s ? img(s.icon, norm(s)) : '<span class="bld-ph"></span>';
    }).join('');
    h += '<div class="bld-bar"><div class="bld-icons">' + skillImgs + '</div><div class="bld-label">Skills</div></div>';

    if (data.pets.length) {
      var petImgs = '';
      d.pets.forEach(function (id, idx) {
        if (idx > 0) { petImgs += '<span class="bld-swap">&#8644;</span>'; }
        var p = lookup(data.pets, id);
        if (p) { petImgs += img(p.icon, { title: p.name, desc: p.description }); }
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
      var art = SPEC_ART[spec.id] || spec.background || '';
      if (art && art.indexOf('://') < 0) { art = new URL(art, location.href).href; }
      var style = art ? ' style="--art: url(' + esc(art) + ')"' : '';
      h += '<div class="bld-line tl-' + (n + 1) + (art ? ' has-art' : '') + '"' + style + '>';
      if (art) {
        var bk = 'b' + (++counter);
        REG[bk] = norm(spec);
        var pos = SPEC_ART_POS[spec.id];
        h += '<div class="bld-hex has-art" data-bt="' + bk + '" tabindex="0" role="img" aria-label="' + esc(spec.name) + '"' +
          (pos ? ' style="--art-pos: ' + pos + '"' : '') + '></div>';
      } else {
        h += '<div class="bld-hex">' + img(spec.icon, { title: spec.name }) + '</div>';
      }
      for (var tier = 1; tier <= 3; tier++) {
        var mi = minors[tier - 1];
        h += '<div class="bld-tier">';
        h += '<div class="bld-minor">' + (mi ? img(mi.icon, norm(mi)) : '') + '</div>';
        h += '<div class="bld-col">';
        byTier(majors, tier).forEach(function (t, row) {
          h += img(t.icon, norm(t), sel.pick[tier - 1] === row + 1 ? 'sel' : '');
        });
        h += '</div>';
        h += '</div>';
      }
      h += '</div>';
    });
    return h;
  }

  function moveBars(root) {
    var bar = root.querySelector('.bld-bar:not(.bld-pets)');
    var pets = root.querySelector('.bld-pets');
    var sSlot = document.querySelector('.bld-slot-skills');
    var pSlot = document.querySelector('.bld-slot-pets');
    if (bar && sSlot) { sSlot.appendChild(bar); }
    if (pets && pSlot) { pSlot.appendChild(pets); }
  }

  function run(el) {
    var d = decode(el.getAttribute('data-build') || '');
    if (!d) {
      el.innerHTML = '<div class="bld-msg">Paste your in-game build code into <code>data-build</code> to show the build here.</div>';
      return;
    }
    el.innerHTML = '<div class="bld-msg">Loading build\u2026</div>';
    loadAll(d).then(function (data) {
      el.innerHTML = render(d, data);
      moveBars(el);
    }).catch(function () {
      el.innerHTML = '<div class="bld-msg">Could not load the build from the game data.</div>';
    });
  }

  /* ---------- hover tooltip ---------- */
  var tip = null, current = null, lastX = 0, lastY = 0;
  var tipW = 0, tipH = 0, placeRaf = 0;
  function ensureTip() {
    if (!tip) {
      tip = document.createElement('div');
      tip.className = 'gw2-tip';
      tip.style.display = 'none';
      document.body.appendChild(tip);
    }
  }
  function measure() { tipW = tip.offsetWidth; tipH = tip.offsetHeight; }
  function place() {
    if (!tip || tip.style.display === 'none') { return; }
    var pad = 14, w = tipW, h = tipH;
    var vw = window.innerWidth, vh = window.innerHeight;
    var left = lastX + pad, top = lastY + pad;
    if (left + w > vw - 8) { left = lastX - w - pad; }
    if (left < 8) { left = 8; }
    if (top + h > vh - 8) { top = lastY - h - pad; }
    if (top < 8) { top = 8; }
    tip.style.transform = 'translate3d(' + Math.round(left) + 'px,' + Math.round(top) + 'px,0)';
  }
  function queuePlace() {
    if (placeRaf) { return; }
    placeRaf = requestAnimationFrame(function () { placeRaf = 0; place(); });
  }
  function hide() {
    current = null;
    if (tip) { tip.style.display = 'none'; }
    if (placeRaf) { cancelAnimationFrame(placeRaf); placeRaf = 0; }
  }
  function find(node) {
    while (node && node !== document) {
      if (node.getAttribute && node.getAttribute('data-bt') && REG[node.getAttribute('data-bt')]) { return node; }
      node = node.parentNode;
    }
    return null;
  }
  function show(el, ev) {
    ensureTip();
    current = el;
    var rect = el.getBoundingClientRect();
    lastX = ev.clientX == null ? rect.left + rect.width / 2 : ev.clientX;
    lastY = ev.clientY == null ? rect.top + rect.height / 2 : ev.clientY;
    tip.innerHTML = tipHtml(REG[el.getAttribute('data-bt')]);
    tip.style.display = 'block';
    measure();
    place();
  }
  document.addEventListener('mouseover', function (ev) {
    var el = find(ev.target);
    if (el && el !== current) { show(el, ev); }
  });
  document.addEventListener('focusin', function (ev) {
    var el = find(ev.target);
    if (el && el !== current) { show(el, {}); }
  });
  document.addEventListener('focusout', function (ev) {
    var next = ev.relatedTarget ? find(ev.relatedTarget) : null;
    if (next !== current) { hide(); }
  });
  document.addEventListener('mousemove', function (ev) {
    if (current) { lastX = ev.clientX; lastY = ev.clientY; queuePlace(); }
  });
  window.addEventListener('scroll', function () { if (current) { hide(); } }, { passive: true });
  document.addEventListener('mouseout', function (ev) {
    if (!current) { return; }
    var next = ev.relatedTarget ? find(ev.relatedTarget) : null;
    if (next !== current) { hide(); }
  });
  document.addEventListener('click', function (ev) {
    if (!window.matchMedia || !window.matchMedia('(hover: none)').matches) { return; }
    var el = find(ev.target);
    if (!el || el === current) { hide(); return; }
    show(el, ev);
  });

  function init() {
    var els = document.querySelectorAll('[data-build]');
    for (var i = 0; i < els.length; i++) { run(els[i]); }
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); }
  else { init(); }
})();
