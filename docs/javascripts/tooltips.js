(function () {
  'use strict';
  var DATA = window.TIP_DATA || {};
  var LANG = /-es(\/|$)/.test(location.pathname) ? 'es' : 'en';
  var API = 'https://api.guildwars2.com/v2/';
  var WIKI = 'https://wiki.guildwars2.com/api.php';
  /* Unleashed variants that are separate skills and not listed in the weapon's skill list. */
  var UNLEASHED_IDS = {
    Hammer: { 1: 63438, 2: 63335, 3: 63197, 4: 63131, 5: 63208 }
  };
  var cache = {}, nameCache = {}, idxPromise = null;

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function norm(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }

  /* GW2 attribute display names. */
  var ATTR_NAMES = {
    CritDamage: 'Ferocity', BoonDuration: 'Concentration', ConditionDuration: 'Expertise',
    Healing: 'Healing Power', ConditionDamage: 'Condition Damage',
    AgonyResistance: 'Agony Resistance'
  };
  function attrFact(text, f) {
    var name = f.target ? (ATTR_NAMES[f.target] || f.target) : '';
    if (text) { return text + ': ' + f.value; }
    return '+' + f.value + (name ? ' ' + name : '');
  }
  /* Item tooltips follow the in-game panel: title, usage, effect, stats, footer. */
  function splitLines(s) {
    return String(s == null ? '' : s).replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/?c(=[^>]*)?>/gi, '').split(/\n+/)
      .map(function (x) { return x.trim(); }).filter(Boolean);
  }
  function fmtDuration(ms) {
    var m = Math.round(Number(ms) / 60000);
    if (m >= 60 && m % 60 === 0) { return (m / 60) + ' h'; }
    return m + ' min';
  }
  var TYPE_LABEL = {
    Food: 'Consumable', Utility: 'Consumable', Consumable: 'Consumable',
    Armor: 'Armor', Weapon: 'Weapon', Trinket: 'Trinket',
    Rune: 'Upgrade Component', Sigil: 'Upgrade Component'
  };
  var WEAPON_TYPES = /^(Axe|Dagger|Focus|Greatsword|Hammer|Harpoon|Longbow|Mace|Pistol|Rifle|Scepter|Shield|Short Bow|Spear|Staff|Sword|Torch|Trident|Warhorn)$/i;
  var ARMOR_TYPES = /^(Helm|Shoulders|Coat|Gloves|Leggings|Boots|Head|Chest|Legs|Feet|Hands)$/i;
  var TRINKET_TYPES = /^(Amulet|Ring|Accessory|Backpiece)$/i;
  function typeLabel(o) {
    var d = o.details || {}, t = d.type || '';
    if (WEAPON_TYPES.test(t)) { return 'Weapon'; }
    if (ARMOR_TYPES.test(t)) { return 'Armor'; }
    if (TRINKET_TYPES.test(t)) { return 'Trinket'; }
    if (t === 'Default' && /infusion/i.test(o.name || '')) { return 'Upgrade Component'; }
    if ((!t || t === 'None') && /^Relic/i.test(o.name || '')) { return 'Relic'; }
    return TYPE_LABEL[t] || '';
  }
  function bindLabel(flags) {
    flags = flags || [];
    if (flags.indexOf('AccountBound') > -1 || flags.indexOf('AccountBindOnUse') > -1) { return 'Account Bound'; }
    if (flags.indexOf('SoulBindOnUse') > -1) { return 'Soulbound on Use'; }
    return '';
  }
  var STAT_LINES = {
    "Berserker's": 'Berserker\u2019s: Power \u00b7 Precision \u00b7 Ferocity',
    "Diviner's": 'Diviner\u2019s: Power \u00b7 Concentration \u00b7 Precision \u00b7 Ferocity',
    "Dragon's": 'Dragon\u2019s: Power \u00b7 Precision \u00b7 Vitality \u00b7 Ferocity'
  };
  /* Ascended medium armour / weapon / trinket values, matching the in-game item panel. */
  var ATTR_ORDER = ['Power', 'Precision', 'Ferocity', 'Concentration'];
  var STAT_ORDER = {
    "Berserker's": ['Power', 'Precision', 'Ferocity'],
    "Diviner's": ['Power', 'Precision', 'Ferocity', 'Concentration'],
    "Dragon's": ['Power', 'Precision', 'Vitality', 'Ferocity']
  };
  var ARMOR_DEFENSE = { Helm: 102, Shoulders: 102, Coat: 355, Gloves: 165, Leggings: 229, Boots: 140 };
  var ARMOR_BASE = {
    "Berserker's": {
      Helm: [63, 45, 45], Shoulders: [47, 34, 34], Coat: [141, 101, 101],
      Gloves: [47, 34, 34], Leggings: [94, 67, 67], Boots: [47, 34, 34]
    },
    "Diviner's": {
      Helm: [54, 30, 30, 54], Shoulders: [40, 22, 22, 40], Coat: [121, 67, 67, 121],
      Gloves: [40, 22, 22, 40], Leggings: [81, 44, 44, 81], Boots: [40, 22, 22, 40]
    },
    "Dragon's": {
      Helm: [54, 30, 30, 54], Shoulders: [40, 22, 22, 40], Coat: [121, 67, 67, 121],
      Gloves: [40, 22, 22, 40], Leggings: [81, 44, 44, 81], Boots: [40, 22, 22, 40]
    }
  };
  var TRINKET_BASE = {
    "Berserker's": {
      Amulet: [157, 108, 108], Ring: [126, 85, 85],
      Accessory: [110, 74, 74], Backpiece: [63, 40, 40]
    },
    "Diviner's": {
      Amulet: [133, 71, 71, 133], Ring: [106, 56, 56, 106],
      Accessory: [92, 49, 49, 92], Backpiece: [52, 27, 27, 52]
    },
    "Dragon's": {
      Amulet: [133, 71, 71, 133], Ring: [106, 56, 56, 106],
      Accessory: [92, 49, 49, 92], Backpiece: [52, 27, 27, 52]
    }
  };
  var WEAPON_BASE = {
    "Berserker's": { one: [125, 90, 90], two: [251, 179, 179] },
    "Diviner's": { one: [108, 59, 59, 108], two: [215, 118, 118, 215] },
    "Dragon's": { one: [108, 59, 59, 108], two: [215, 118, 118, 215] }
  };
  var WEAPON_STRENGTH = {
    Axe: [900, 1100], Dagger: [970, 1030], Focus: [873, 927], Greatsword: [1045, 1155],
    Hammer: [1034, 1166], Longbow: [966, 1134], Mace: [940, 1060], Pistol: [920, 1080],
    Rifle: [1035, 1265], Scepter: [940, 1060], Shield: [846, 954], 'Short Bow': [950, 1050],
    Staff: [1034, 1166], Sword: [950, 1050], Torch: [828, 972], Trident: [950, 1050],
    Warhorn: [855, 945]
  };
  function statLines(values, prefix) {
    if (!values) { return []; }
    var order = STAT_ORDER[prefix] || ATTR_ORDER;
    return values.map(function (v, i) { return '+' + v + ' ' + order[i]; });
  }
  function slotType(slot) {
    if (/Helm|Shoulders|Coat|Gloves|Leggings|Boots/i.test(slot)) { return 'Armor'; }
    if (/Hand|Two Handed/i.test(slot)) { return 'Weapon'; }
    if (/Backpiece|Accessory|Amulet|Ring/i.test(slot)) { return 'Trinket'; }
    if (/Relic/i.test(slot)) { return 'Relic'; }
    return '';
  }
  function uniq(list) {
    var seen = {};
    return list.filter(function (x) {
      if (!x || seen[x]) { return false; }
      seen[x] = 1;
      return true;
    });
  }

  function getJSON(path) {
    return fetch(API + path).then(function (r) {
      if (!r.ok) { throw new Error(path + ' ' + r.status); }
      return r.json();
    });
  }
  function fetchOne(kind, id) {
    var k = kind + ':' + id + ':' + LANG;
    if (!cache[k]) { cache[k] = getJSON(kind + '/' + id + '?lang=' + LANG); }
    return cache[k];
  }

  /* ---------- turning game data into tooltip content ---------- */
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
  function fromSkill(o, kind) {
    var recharge = null, facts = [];
    (o.facts || []).forEach(function (f) {
      if (f.type === 'Recharge' && recharge === null) { recharge = f.value; return; }
      facts.push({ icon: f.icon, text: factText(f) });
    });
    return {
      title: o.name, desc: o.description, recharge: recharge, facts: facts, icon: o.icon,
      armoryKind: kind || 'skills', armoryId: o.id
    };
  }
  function fromItem(o) {
    var d = o.details || {}, stats = [], paras = [], effect = null, usage = '';
    var lines = splitLines(d.description);
    var outer = splitLines(o.description);
    var consumable = /^(Food|Utility|Consumable)$/.test(d.type || '');
    function takeLine(l) {
      if (/^Double-click\b/i.test(l)) { if (!usage) { usage = l; } }
      else if (/^Element:/i.test(l)) { effect = { label: 'Element', text: l.replace(/^Element:\s*/i, '') }; }
      else if (/^[+\-\u2212]/.test(l) || /^Gain\b/i.test(l) || /^\d+%/.test(l)) { stats.push(l); }
      else { paras.push(l); }
    }
    if (consumable) {
      usage = 'Double-click to consume.';
      if (d.duration_ms && d.name) {
        effect = {
          icon: d.icon,
          label: d.name + ' (' + fmtDuration(d.duration_ms) + ')',
          text: lines.shift() || ''
        };
      }
      lines.forEach(function (l) { stats.push(l); });
      outer.forEach(function (l) {
        if (/^Double-click\b/i.test(l)) { return; }
        paras.push(l);
      });
    } else {
      outer.forEach(takeLine);
      lines.forEach(takeLine);
      (d.bonuses || []).forEach(function (b) { stats.push(b); });
      var u = d.infix_upgrade;
      if (u) {
        (u.attributes || []).forEach(function (a) {
          stats.push('+' + a.modifier + ' ' + (ATTR_NAMES[a.attribute] || a.attribute));
        });
        if (u.buff && u.buff.description) {
          splitLines(u.buff.description).forEach(function (l) { stats.push(l); });
        }
      }
    }
    var tl = typeLabel(o);
    if (d.min_power && d.max_power) {
      stats.unshift('Weapon Strength: ' + d.min_power + ' \u2013 ' + d.max_power);
    } else if (d.defense) {
      stats.unshift('Defense: ' + d.defense);
    }
    if (!usage && (tl === 'Armor' || tl === 'Weapon' || tl === 'Trinket')) {
      usage = 'Double-click to equip.';
    }
    var foot = [];
    if (tl) { foot.push(tl); }
    if (o.level > 0) { foot.push('Required Level: ' + o.level); }
    var bl = bindLabel(o.flags);
    if (bl) { foot.push(bl); }
    return {
      kind: 'item', title: o.name, icon: o.icon, rarity: o.rarity,
      usage: usage, effect: effect, facts: uniq(stats),
      armoryKind: 'items', armoryId: o.id,
      desc: paras.join('\n'), foot: foot
    };
  }
  function hasData(def) {
    return !!(def && (def.item || def.skill || def.trait || def.id));
  }
  function load(def) {
    if (def.item) { return fetchOne('items', def.item).then(fromItem); }
    if (def.skill) {
      return fetchOne('skills', def.skill).then(function (o) { return fromSkill(o, 'skills'); });
    }
    if (def.trait) {
      return fetchOne('traits', def.trait).then(function (o) { return fromSkill(o, 'traits'); });
    }
    return fetchOne('skills', def.id).then(function (o) { return fromSkill(o, 'skills'); })
      .catch(function () {
        return fetchOne('traits', def.id).then(function (o) { return fromSkill(o, 'traits'); });
      });
  }

  /* ---------- finding things by name (no IDs needed) ---------- */
  function batches(ids, n) {
    var out = [];
    for (var i = 0; i < ids.length; i += n) { out.push(ids.slice(i, i + n)); }
    return out;
  }
  function allOf(kind, ids) {
    return Promise.all(batches(ids, 200).map(function (b) {
      return getJSON(kind + '?ids=' + b.join(','));
    })).then(function (parts) { return [].concat.apply([], parts); });
  }
  function rangerIndex() {
    if (idxPromise) { return idxPromise; }
    try {
      var saved = JSON.parse(localStorage.getItem('gw2-ranger-index-v2') || 'null');
      if (saved && Date.now() - saved.t < 7 * 86400000) {
        idxPromise = Promise.resolve(saved.m);
        return idxPromise;
      }
    } catch (e) { /* ignore */ }
    idxPromise = Promise.all([getJSON('professions/Ranger'), getJSON('specializations?ids=all'),
      getJSON('pets?ids=all').catch(function () { return []; })])
      .then(function (r) {
        var skillIds = (r[0].skills || []).map(function (s) { return s.id; });
        var w = r[0].weapons || {};
        Object.keys(w).forEach(function (k) {
          (w[k].skills || []).forEach(function (s) { skillIds.push(s.id); });
        });
        r[2].forEach(function (p) {
          (p.skills || []).forEach(function (s) { skillIds.push(typeof s === 'object' ? s.id : s); });
        });
        var traitIds = [];
        r[1].forEach(function (s) {
          if (s.profession === 'Ranger') { traitIds = traitIds.concat(s.minor_traits || [], s.major_traits || []); }
        });
        return Promise.all([allOf('skills', skillIds), allOf('traits', traitIds)]);
      }).then(function (r) {
        var m = {};
        function add(list, kind) {
          list.forEach(function (o) {
            var k = norm(o.name);
            if (k && (!m[k] || (!m[k][2] && o.description))) { m[k] = [kind, o.id, !!o.description]; }
          });
        }
        add(r[1], 'traits');
        add(r[0], 'skills');
        try { localStorage.setItem('gw2-ranger-index-v2', JSON.stringify({ t: Date.now(), m: m })); } catch (e) { /* ignore */ }
        return m;
      });
    idxPromise.catch(function () { idxPromise = null; });
    return idxPromise;
  }

  function wikiId(title) {
    var url = WIKI + '?action=query&prop=revisions&rvprop=content&rvslots=main&rvsection=0' +
      '&redirects=1&format=json&formatversion=2&origin=*&titles=' + encodeURIComponent(title);
    return fetch(url).then(function (r) { return r.json(); }).then(function (j) {
      var p = j.query && j.query.pages && j.query.pages[0];
      if (!p || p.missing) { return null; }
      var rev = p.revisions && p.revisions[0];
      var c = (rev && rev.slots && rev.slots.main && rev.slots.main.content) || '';
      var id = /\|\s*id\s*=\s*(\d+)/i.exec(c);
      if (!id) { return null; }
      var kind = /\{\{\s*skill infobox/i.test(c) ? 'skills' :
        /\{\{\s*trait infobox/i.test(c) ? 'traits' :
        /\{\{\s*(?:item|weapon|armor|trinket|back item) infobox/i.test(c) ? 'items' : null;
      if (!kind) { return null; }
      return { kind: kind, id: parseInt(id[1], 10) };
    });
  }
  function wikiLookup(name) {
    var plain = name.replace(/^[\"\u201c\u201d']+|[\"\u201c\u201d']+$/g, '');
    var tries = [name.replace(/[\u201c\u201d]/g, '"').replace(/\u2019/g, "'")];
    if (plain !== tries[0]) { tries.push(plain.replace(/\u2019/g, "'")); }
    return tries.reduce(function (p, t) {
      return p.then(function (found) { return found || wikiId(t).catch(function () { return null; }); });
    }, Promise.resolve(null)).then(function (hit) {
      if (!hit) { return null; }
      return fetchOne(hit.kind, hit.id).then(function (o) {
        return hit.kind === 'items' ? fromItem(o) : fromSkill(o, hit.kind);
      });
    });
  }
  function findByName(name) {
    var k = norm(name);
    if (!nameCache[k]) {
      nameCache[k] = rangerIndex().then(function (idx) {
        var hit = idx[k];
        if (hit) {
          return fetchOne(hit[0], hit[1]).then(function (o) { return fromSkill(o, hit[0]); });
        }
        return wikiLookup(name);
      }).catch(function () { return wikiLookup(name); }).catch(function () { return null; });
    }
    return nameCache[k];
  }

  /* ---------- reading the page ---------- */
  function hasClass(el, c) { return (' ' + (el.className || '') + ' ').indexOf(' ' + c + ' ') > -1; }
  function nameOf(el) {
    var n = '';
    if (hasClass(el, 'gear-sub')) { n = el.textContent; }
    else if (hasClass(el, 'gear-item') || hasClass(el, 'gear-name')) {
      var g = hasClass(el, 'gear-name') ? el : el.querySelector('.gear-name');
      if (g) { n = (g.firstChild && g.firstChild.nodeType === 3) ? g.firstChild.nodeValue : g.textContent; }
    } else {
      var s = el.querySelector('.t-skill, .t-boon, .t-item, .t-sigil');
      n = (s || el).textContent || el.getAttribute('aria-label') || el.getAttribute('alt') || '';
    }
    return String(n || '').replace(/\s+/g, ' ').trim();
  }
  function isGeneric(key) {
    return /^(b|d|dr|sc)-/.test(key) || /^(hammer|axe-main|axe-off|sword|warhorn|longbow|staff)$/.test(key);
  }
  /* Load a rune / sigil / infusion group and keep its bonus lines separate. */
  function loadUpgrade(group, def) {
    var isInf = /infusion/i.test(group.tt || '') || /infusion/i.test(group.name || '');
    var out = {
      kind: isInf ? 'infusion' : 'upgrade', name: group.name, icon: group.icon, lines: []
    };
    if (!def || !def.item) { return Promise.resolve(out); }
    return fetchOne('items', def.item).then(function (o) {
      var d = o.details || {};
      if (isInf) {
        var inf = d.infix_upgrade || {};
        (inf.attributes || []).forEach(function (a) {
          out.lines.push('+' + a.modifier + ' ' + (ATTR_NAMES[a.attribute] || a.attribute));
        });
        if (!out.lines.length && inf.buff && inf.buff.description) {
          out.lines = splitLines(inf.buff.description);
        }
      } else if (d.bonuses && d.bonuses.length) {
        out.lines = d.bonuses.slice();
      } else if (d.infix_upgrade && d.infix_upgrade.buff && d.infix_upgrade.buff.description) {
        out.lines = splitLines(d.infix_upgrade.buff.description);
      }
      return out;
    }).catch(function () { return out; });
  }
  function fromDom(el) {
    var tile = el.closest && el.closest('.gear-tile, .gear-trinket');
    if (tile) {
      if (tile.classList.contains('is-blank')) { return Promise.resolve(null); }
      var titleEl = tile.querySelector('.gear-tile-name, .gear-trinket-name');
      var title = (tile.getAttribute('data-name') ||
        (titleEl ? titleEl.textContent : '')).replace(/\s+/g, ' ').trim();
      var slot = tile.getAttribute('data-slot') || '';
      var category = slotType(slot);
      var tprefix = title.split(' ')[0];
      var ticon = tile.querySelector('.gear-tile-icon, .gear-trinket-icon');
      var tentry = {
        kind: 'item', category: category, title: title, rarity: category ? 'Ascended' : '',
        icon: ticon ? ticon.getAttribute('src') : '',
        stats: [], upgrades: [], infusions: [], foot: []
      };
      if (category === 'Trinket') {
        tentry.title = title + ' ' + slot;
        tentry.stats = statLines((TRINKET_BASE[tprefix] || {})[slot], tprefix);
        tentry.foot = ['Ascended', 'Trinket', slot, 'Required Level: 80'];
        return loadSubs(tile, tentry, category);
      }
      return Promise.resolve(tentry);
    }
    var item = (el.closest && el.closest('.gear-item')) || el;
    var g = item.querySelector('.gear-name');
    var title = g ? g.textContent.replace(/\s+/g, ' ').trim() : '';
    var slotEl = item.querySelector('.gear-slot');
    var slot = slotEl ? slotEl.textContent.replace(/\s+/g, ' ').trim() : '';
    var base = (slot && title.slice(-slot.length) === slot) ? title.slice(0, -slot.length).trim() : title;
    var category = slotType(slot);
    var prefix = base.split(' ')[0];
    var iconEl = item.querySelector('.gear-icon');
    var entry = {
      kind: 'item', category: category, title: base, rarity: category ? 'Ascended' : '',
      icon: iconEl ? iconEl.getAttribute('src') : '',
      stats: [], upgrades: [], infusions: [], foot: []
    };

    if (category === 'Armor') {
      entry.title = base + ' ' + slot;
      if (ARMOR_DEFENSE[slot]) { entry.power = { label: 'Defense:', value: ARMOR_DEFENSE[slot] }; }
      entry.stats = statLines((ARMOR_BASE[prefix] || {})[slot], prefix);
      entry.foot = ['Ascended', 'Medium', slot, 'Required Level: 80'];
    } else if (category === 'Weapon') {
      var wtype = base.replace(/^\S+\s+/, '');
      var hand = /Two Handed/i.test(slot) ? 'two' : 'one';
      var ws = WEAPON_STRENGTH[wtype];
      if (ws) { entry.power = { label: 'Weapon Strength:', value: ws[0] + ' \u2013 ' + ws[1] }; }
      entry.stats = statLines((WEAPON_BASE[prefix] || {})[hand], prefix);
      entry.foot = ['Ascended', 'Weapon', 'Required Level: 80'];
    } else if (category === 'Trinket') {
      entry.title = base + ' ' + slot;
      entry.stats = statLines((TRINKET_BASE[prefix] || {})[slot], prefix);
      entry.foot = ['Ascended', 'Trinket', slot, 'Required Level: 80'];
    }

    return loadSubs(item, entry, category);
  }
  function loadSubs(container, entry, category) {
    var groups = {}, order = [];
    var subs = container.querySelectorAll('.gear-sub, .gear-tile-sub');
    for (var i = 0; i < subs.length; i++) {
      var s = subs[i], key = s.getAttribute('data-tt');
      if (!key || !DATA[key]) { continue; }
      if (!groups[key]) {
        var im = s.querySelector('img');
        groups[key] = {
          tt: key, name: s.textContent.replace(/\s+/g, ' ').trim(),
          icon: im ? im.getAttribute('src') : '',
          count: parseInt(s.getAttribute('data-count') || '1', 10) || 1
        };
        order.push(key);
      }
    }
    if (!order.length) { return Promise.resolve(entry); }
    return Promise.all(order.map(function (key) {
      return loadUpgrade(groups[key], DATA[key]);
    })).then(function (parts) {
      parts.forEach(function (u, idx) {
        if (!u) { return; }
        if (u.kind === 'infusion') {
          var n = (groups[order[idx]] || {}).count || 1;
          for (var k = 0; k < n; k++) { entry.infusions.push(u); }
        } else {
          if (category === 'Armor' && /^Superior Rune/.test(u.name)) { u.name += ' (6/6)'; }
          entry.upgrades.push(u);
        }
      });
      return entry;
    });
  }
  function resolve(el) {
    var direct = /^(skills|traits|items):(\d+)$/.exec(el.getAttribute('data-tt-id') || '');
    if (direct) {
      return fetchOne(direct[1], direct[2]).then(function (o) {
        return direct[1] === 'items' ? fromItem(o) : fromSkill(o, direct[1]);
      });
    }
    var key = el.getAttribute('data-tt');
    if (hasData(DATA[key])) { return load(DATA[key]); }
    if (isGeneric(key)) { return fromDom(el); }
    var name = nameOf(el);
    if (!name) { return Promise.resolve(null); }
    return findByName(name).then(function (e) { return e || { title: name }; });
  }

  /* ---------- icon resolution ---------- */
  function find(node) {
    if (node && node.closest && node.closest('.gear-note-wrap')) { return null; }
    while (node && node !== document) {
      if (node.getAttribute && node.getAttribute('data-tt')) { return node; }
      node = node.parentNode;
    }
    return null;
  }

  /* ---------- pictures: fill in missing icons, weapon skill rows ---------- */
  function fixIcon(img) {
    if (img.getAttribute('data-auto-tried')) { return; }
    img.setAttribute('data-auto-tried', '1');
    var el = find(img);
    if (!el) { return; }
    resolve(el).then(function (e) { if (e && e.icon) { img.src = e.icon; } }).catch(function () { /* ignore */ });
  }
  function scanIcons() {
    var imgs = document.querySelectorAll('img');
    for (var i = 0; i < imgs.length; i++) {
      var im = imgs[i];
      var broken = im.complete && im.naturalWidth === 0 && im.getAttribute('src');
      if (hasClass(im, 'auto-icon') || broken) { fixIcon(im); }
    }
  }
  function stripImg(icon, alt, id, cls) {
    if (!id) { return ''; }
    return '<span class="skill-strip-armory' + (cls ? ' ' + cls : '') +
      '" data-armory-embed="skills" data-armory-ids="' + esc(id) +
      '" data-armory-size="42" tabindex="0" aria-label="' + esc(alt) +
      '"><img src="' + esc(icon) + '" alt="' + esc(alt) + '"></span>';
  }
  function fillStrips() {
    var strips = document.querySelectorAll('.skill-strip[data-weapon], .skill-strip[data-skills], .skill-strip[data-skill-ids]');
    if (!strips.length) { return Promise.resolve(); }
    var pending = [];
    Array.prototype.forEach.call(strips, function (strip) {
      var skillIds = strip.getAttribute('data-skill-ids');
      if (skillIds) {
        var ids = skillIds.split(',').map(function (id) {
          return parseInt(id.trim(), 10);
        }).filter(function (id) { return id > 0; });
        pending.push(allOf('skills', ids).then(function (skills) {
          var byId = {};
          skills.forEach(function (skill) { byId[skill.id] = skill; });
          strip.innerHTML = ids.map(function (id) {
            var skill = byId[id];
            return skill ? stripImg(skill.icon, skill.name, skill.id) : '';
          }).join('');
        }));
        return;
      }
      var names = strip.getAttribute('data-skills');
      if (names) {
        var list = names.split('|').map(function (n) { return n.trim(); });
        pending.push(Promise.all(list.map(findByName)).then(function (entries) {
          strip.innerHTML = entries.map(function (e, i) {
            return e && e.icon ? stripImg(e.icon, list[i], e.armoryId) : '';
          }).join('');
        }));
        return;
      }
      pending.push(getJSON('professions/Ranger').then(function (p) {
        var weapon = strip.getAttribute('data-weapon');
        var w = (p.weapons || {})[weapon];
        if (!w) { return; }
        var want = (strip.getAttribute('data-unleashed') || '').split(',').map(function (x) { return parseInt(x, 10); });
        var unlIds = UNLEASHED_IDS[weapon] || {};
        var bySlot = {}, all = [];
        (w.skills || []).forEach(function (s) {
          var m = /^Weapon_([1-5])$/.exec(s.slot || '');
          if (m) { (bySlot[m[1]] = bySlot[m[1]] || []).push(s.id); all.push(s.id); }
        });
        Object.keys(unlIds).forEach(function (slot) {
          if (all.indexOf(unlIds[slot]) < 0) { all.push(unlIds[slot]); }
        });
        if (!all.length) { return; }
        return allOf('skills', all).then(function (skills) {
          var byId = {};
          skills.forEach(function (o) { byId[o.id] = o; });
          var h = '';
          for (var n = 1; n <= 5; n++) {
            var c = (bySlot[n] || []).map(function (id) { return byId[id]; }).filter(Boolean);
            var chosen = want.indexOf(n) > -1 ? byId[unlIds[n]] : null;
            if (!chosen) {
              if (!c.length) { continue; }
              var unl = c.filter(function (o) { return /^unleashed\b/i.test(o.name); });
              var std = c.filter(function (o) { return !/^unleashed\b/i.test(o.name); });
              var pool = want.indexOf(n) > -1 ? (unl.length ? unl : c) : (std.length ? std : c);
              chosen = pool[0];
            }
            h += stripImg(chosen.icon, chosen.name, chosen.id);
          }
          strip.innerHTML = h;
        });
      }).catch(function () { /* ignore */ }));
    });
    return Promise.all(pending);
  }
  /* ---------- use Armory as the tooltip renderer ---------- */
  function armoryRef(def) {
    if (!def) { return null; }
    if (def.item) { return { kind: 'items', id: def.item }; }
    if (def.trait) { return { kind: 'traits', id: def.trait }; }
    if (def.skill) { return { kind: 'skills', id: def.skill }; }
    if (def.id) { return { kind: 'skills', id: def.id }; }
    return null;
  }
  function makeArmoryEmbed(el, ref) {
    if (!ref || !ref.id || !ref.kind || !el.parentNode) { return false; }
    var color = '';
    var inner = el.querySelector('[class*="t-"]');
    var colorClasses = inner ? (inner.className || '').split(/\s+/) :
      (el.classList.contains('t-item') || el.classList.contains('t-sigil') ||
        el.classList.contains('t-skill') || el.classList.contains('t-boon')) ?
        (el.className || '').split(/\s+/) : [];
    for (var i = 0; i < colorClasses.length; i++) {
      if (/^t-[a-z]/.test(colorClasses[i])) { color = colorClasses[i]; break; }
    }
    var big = el.classList.contains('trait-icon');
    var iconOnly = el.classList.contains('rotation-icon-only');
    var labelTip = el.classList.contains('sb-cons-tip');
    var label = el.getAttribute('data-label');
    var span = document.createElement('span');
    span.className = 'tt-armory' + (color ? ' ' + color : '') +
      (el.classList.contains('gear-sub-name') ? ' gear-sub-name' : '') +
      (big ? ' trait-icon' : '') +
      (el.classList.contains('mistlock-icon') ? ' mistlock-icon' : '') +
      (iconOnly ? ' rotation-icon-only' : '') +
      (labelTip ? ' sb-cons-tip' : '');
    if (label) {
      span.setAttribute('data-label', label);
      span.style.setProperty('--sb-label', '"' + label.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"');
    }
    span.setAttribute('data-armory-embed', ref.kind);
    span.setAttribute('data-armory-ids', String(ref.id));
    span.setAttribute('data-armory-size',
      el.getAttribute('data-armory-size') || (big ? '56' : '20'));
    span.setAttribute('tabindex', '0');
    span.setAttribute('aria-label', nameOf(el));
    if (!big && !iconOnly) { span.setAttribute('data-armory-inline-text', 'wiki'); }
    span.innerHTML = el.innerHTML;
    el.parentNode.replaceChild(span, el);
    return true;
  }
  function toEmbeds() {
    var nodes = Array.prototype.slice.call(document.querySelectorAll('.tt[data-tt]'));
    return Promise.all(nodes.map(function (el) {
      if (el.querySelector('.tt')) { return Promise.resolve(); }
      var direct = /^(skills|traits|items):(\d+)$/.exec(el.getAttribute('data-tt-id') || '');
      if (direct && makeArmoryEmbed(el, { kind: direct[1], id: direct[2] })) {
        return Promise.resolve();
      }
      var ref = armoryRef(DATA[el.getAttribute('data-tt')]);
      if (ref && makeArmoryEmbed(el, ref)) { return Promise.resolve(); }

      return resolve(el).then(function (entry) {
        if (!el.parentNode) { return; }
        var resolved = entry && entry.armoryKind && entry.armoryId ?
          { kind: entry.armoryKind, id: entry.armoryId } : null;
        if (makeArmoryEmbed(el, resolved)) { return; }
        var name = nameOf(el);
        if (!name) { return; }
        return findByName(name).then(function (found) {
          if (el.parentNode && found && found.armoryKind && found.armoryId) {
            makeArmoryEmbed(el, { kind: found.armoryKind, id: found.armoryId });
          }
        });
      }).catch(function (error) {
        console.error('Could not resolve GW2 Armory embed for tooltip.', error);
      });
    }));
  }
  var armoryReady = Promise.all([toEmbeds(), fillStrips()]);
  (window.GW2A_EMBED_READY = window.GW2A_EMBED_READY || []).push(armoryReady);

  document.addEventListener('error', function (ev) {
    var t = ev.target;
    if (t && t.tagName === 'IMG') { fixIcon(t); }
  }, true);
  scanIcons();
  window.addEventListener('load', scanIcons);

})();
