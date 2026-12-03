(function () {
  'use strict';
  var DATA = window.TIP_DATA || {};
  var LANG = /-es(\/|$)/.test(location.pathname) ? 'es' : 'en';
  var API = 'https://api.guildwars2.com/v2/';
  var cache = {};
  var current = null;
  var lastX = 0, lastY = 0;

  var tip = document.createElement('div');
  tip.className = 'gw2-tip';
  tip.style.display = 'none';
  document.body.appendChild(tip);

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function clean(s) {
    s = String(s == null ? '' : s)
      .replace(/<\/?c(=[^>]*)?>/gi, '')
      .replace(/<br\s*\/?>/gi, '\n');
    return esc(s).replace(/\n/g, '<br>');
  }

  function fetchOne(kind, id) {
    var k = kind + ':' + id + ':' + LANG;
    if (!cache[k]) {
      cache[k] = fetch(API + kind + '/' + id + '?lang=' + LANG).then(function (r) {
        if (!r.ok) { throw new Error(r.status); }
        return r.json();
      });
    }
    return cache[k];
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
      case 'AttributeAdjust': return t + ': ' + f.value;
      case 'ComboField': return 'Combo Field: ' + f.field_type;
      case 'ComboFinisher': return 'Combo Finisher: ' + f.finisher_type;
      case 'Buff':
      case 'PrefixedBuff':
        return (f.apply_count > 1 ? f.apply_count + 'x ' : '') + (f.status || t) +
          (f.duration ? ' (' + f.duration + 's)' : '') +
          (f.description ? ': ' + f.description : '');
      default: return t || f.type;
    }
  }

  function fromSkill(o) {
    var recharge = null, facts = [];
    (o.facts || []).forEach(function (f) {
      if (f.type === 'Recharge' && recharge === null) { recharge = f.value; return; }
      facts.push({ icon: f.icon, text: factText(f) });
    });
    return { title: o.name, desc: o.description, recharge: recharge, facts: facts };
  }

  function fromItem(o) {
    var d = o.details || {}, facts = [];
    (d.bonuses || []).forEach(function (b, i) { facts.push({ text: '(' + (i + 1) + ') ' + b }); });
    var u = d.infix_upgrade;
    if (u) {
      (u.attributes || []).forEach(function (a) { facts.push({ text: '+' + a.modifier + ' ' + a.attribute }); });
      if (u.buff && u.buff.description) { facts.push({ text: u.buff.description }); }
    }
    if (d.description) { facts.push({ text: d.description }); }
    return { title: o.name, desc: o.description, rarity: o.rarity, meta: o.rarity, facts: facts };
  }

  function fromManual(m) {
    return {
      title: m.title, desc: m.desc, recharge: m.recharge, rarity: m.rarity, meta: m.meta,
      facts: (m.facts || []).map(function (f) { return typeof f === 'string' ? { text: f } : f; })
    };
  }

  function load(def) {
    if (def.manual) { return Promise.resolve(fromManual(def.manual)); }
    if (def.item) { return fetchOne('items', def.item).then(fromItem); }
    if (def.skill) { return fetchOne('skills', def.skill).then(fromSkill); }
    if (def.trait) { return fetchOne('traits', def.trait).then(fromSkill); }
    if (def.id) {
      return fetchOne('skills', def.id)
        .catch(function () { return fetchOne('traits', def.id); })
        .then(fromSkill);
    }
    return Promise.resolve(null);
  }

  function hasData(def) {
    return !!(def && (def.manual || def.item || def.skill || def.trait || def.id));
  }

  function render(e) {
    var h = '<div class="gw2-tip-head"><span class="gw2-tip-title' +
      (e.rarity ? ' r-' + esc(e.rarity) : '') + '">' + esc(e.title) + '</span>';
    if (e.recharge !== null && e.recharge !== undefined) {
      h += '<span class="gw2-tip-rech">' + esc(e.recharge) + '</span>';
    }
    h += '</div>';
    if (e.meta) { h += '<div class="gw2-tip-meta">' + esc(e.meta) + '</div>'; }
    if (e.desc) { h += '<div class="gw2-tip-desc">' + clean(e.desc) + '</div>'; }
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

  function place() {
    if (tip.style.display === 'none') { return; }
    var pad = 14, w = tip.offsetWidth, h = tip.offsetHeight;
    var vw = window.innerWidth, vh = window.innerHeight;
    var left = lastX + pad, top = lastY + pad;
    if (left + w > vw - 8) { left = lastX - w - pad; }
    if (left < 8) { left = 8; }
    if (top + h > vh - 8) { top = lastY - h - pad; }
    if (top < 8) { top = 8; }
    tip.style.left = (left + window.pageXOffset) + 'px';
    tip.style.top = (top + window.pageYOffset) + 'px';
  }

  function hide() {
    current = null;
    tip.style.display = 'none';
  }

  function find(node) {
    while (node && node !== document) {
      if (node.getAttribute && node.getAttribute('data-tt') && hasData(DATA[node.getAttribute('data-tt')])) {
        return node;
      }
      node = node.parentNode;
    }
    return null;
  }

  function show(el, ev) {
    current = el;
    lastX = ev.clientX; lastY = ev.clientY;
    tip.innerHTML = '<div class="gw2-tip-desc">\u2026</div>';
    tip.style.display = 'block';
    place();
    load(DATA[el.getAttribute('data-tt')]).then(function (e) {
      if (current !== el) { return; }
      if (!e) { hide(); return; }
      tip.innerHTML = render(e);
      place();
    }).catch(function () {
      if (current !== el) { return; }
      tip.innerHTML = '<div class="gw2-tip-desc">Could not load this tooltip.</div>';
      place();
    });
  }

  document.addEventListener('mouseover', function (ev) {
    var el = find(ev.target);
    if (el && el !== current) { show(el, ev); }
  });
  document.addEventListener('mousemove', function (ev) {
    if (current) { lastX = ev.clientX; lastY = ev.clientY; place(); }
  });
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
})();
