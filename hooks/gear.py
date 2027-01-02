"""MkDocs hook: render a gear grid from data/builds/<name>.yml.

Usage in Markdown:
    <!-- gear: power-soulbeast -->

The marker is replaced at build time with the same markup the site's CSS
expects, so nothing changes in the browser and no JavaScript is required.
"""
import os
import html
import re

try:
    import yaml
except ImportError:  # pragma: no cover
    yaml = None

try:
    from . import shorthands, snippets
except Exception:  # pragma: no cover - hooks are loaded as top-level modules
    import shorthands
    import snippets

MARKER = re.compile(r'<!--\s*gear:\s*([A-Za-z0-9_-]+)\s*-->')
NOTE_MARKER = re.compile(
    r'<!--\s*gear-note:\s*([A-Za-z0-9_-]+)\s+([A-Za-z0-9_-]+)\s*-->')


BASE_PREFIX = '/Fractal-Meta-Builds-Guides/'


def _asset(src, prefix):
    """Normalize a CMS-uploaded or docs-root media path for the built page."""
    if not src:
        return ''
    src = str(src).strip()
    if src.startswith(('http://', 'https://', '//', 'data:')):
        return src
    if src.startswith(BASE_PREFIX):
        src = src[len(BASE_PREFIX):]
    if src.startswith('/'):
        src = src[1:]
    if src.startswith('../'):
        return src
    return prefix + src


def _esc(value):
    return html.escape(value or '', quote=False)


def _img(src, prefix, cls=None):
    attr = ' class="%s"' % cls if cls else ''
    return '<img%s src="%s" alt="">' % (attr, _asset(src, prefix))


def _name_html(item, note=''):
    name = _esc(item.get('name'))
    slot = item.get('slot')
    out = '%s%s' % (name, note or '')
    if slot:
        out += ' <span class="gear-slot">%s</span>' % _esc(slot)
    return out


def _sub_classes(tt):
    classes = 'gear-sub'
    tt = tt or ''
    if tt.startswith('rune-'):
        classes += ' is-rune'
    elif tt.startswith('sigil-'):
        classes += ' is-sigil'
    elif tt == 'infusion-mighty':
        classes += ' is-infusion'
    return classes


def _item_content(item, prefix, sub_notes=None, name_note='', tab_stat=None):
    """Everything inside an item row, without the row wrapper."""
    item_id, upgrades, infusions = _item_armory(item)
    stat = _item_stat(item, tab_stat)
    out = []
    if item.get('icon'):
        if _is_slot_icon(item):
            out.append('<img class="gear-icon" src="%s" alt="">' %
                       _asset(item['icon'], prefix))
        elif item_id:
            out.append(_armory_slot(item_id, 'gear-icon-slot', 'gear',
                                    stat, upgrades, infusions))
        else:
            out.append('<img class="gear-icon" src="%s" alt="">' %
                       _asset(item['icon'], prefix))
    out.append('<div class="gear-text"><div class="gear-name">')
    out.append('%s</div>' % _name_html(item, name_note))
    for sub in item.get('subs') or []:
        stt = sub.get('tt') or ''
        out.append('<div class="%s">' % _sub_classes(stt))
        if sub.get('icon'):
            sid = _SUB_IDS.get(stt)
            if sid:
                name = _esc(sub.get('text'))
                out.append(
                    '<span class="tt gear-sub-name" data-tt="%s" '
                    'data-tt-id="items:%d" data-armory-size="32">'
                    '<img class="gear-sub-icon" src="%s" alt="">'
                    '<span class="gear-sub-label">%s</span></span>' %
                    (html.escape(stt, quote=True), sid,
                     _asset(sub['icon'], prefix), name)
                )
            else:
                out.append(_img(sub['icon'], prefix))
                out.append('%s' % _esc(sub.get('text')))
        else:
            out.append('%s' % _esc(sub.get('text')))
        if sub_notes and stt in sub_notes:
            out.append(sub_notes[stt])
        out.append('</div>')
    out.append('</div>')
    return ''.join(out)


def _item_classes(item):
    classes = 'gear-item'
    if item.get('icon'):
        classes += ' has-icon'
    if item.get('blank'):
        classes += ' is-blank'
    if _is_slot_icon(item):
        classes += ' is-slot'
    return classes


def _item_html(item, prefix, sub_notes=None, name_note='', tab_stat=None):
    return '<div class="%s">%s</div>' % (
        _item_classes(item),
        _item_content(item, prefix, sub_notes, name_note, tab_stat))


def _buff_html(buff, prefix):
    name = _esc(buff.get('name'))
    tt = _esc(buff.get('tt'))
    if not buff.get('icon'):
        return ''
    bid = _SUB_IDS.get(buff.get('tt'))
    if bid:
        return ('<span class="gear-buff-slot">%s</span>' %
                _armory_embed(bid, _ARMORY_SIZES['buff']))
    return ('<img class="gear-buff" src="%s" alt="%s" data-tt="%s">' %
            (_asset(buff['icon'], prefix), name, tt))


def _col_items(col):
    items = []
    for block in (col or {}).get('blocks') or []:
        items.extend(block.get('items') or [])
    return items


def _col_groups(col):
    """Flatten a column into ordered (heading, items) groups.

    Sveltia writes `heading: ''` for empty optional fields, so only a
    non-empty heading starts a new group. Items on every block are kept.
    """
    groups = []
    current = None
    for block in (col or {}).get('blocks') or []:
        heading = block.get('heading')
        if isinstance(heading, str):
            heading = heading.strip()
        if heading:
            current = {'heading': heading, 'items': []}
            groups.append(current)
        elif current is None:
            current = {'heading': None, 'items': []}
            groups.append(current)
        items = block.get('items') or []
        if items:
            current['items'].extend(items)
    return groups


def _box_html(title, inner):
    head = ('<div class="gear-box-title">%s</div>' % _esc(title)) if title else ''
    return '<div class="gear-box">%s%s</div>' % (head, inner)


_CONS_TYPES = {
    'food': ('Food', 'nourishment-food'),
    'utility': ('Utility', 'nourishment-utility'),
    'relic': ('Relic', None),
}

# Armory item ids for the gear the guide displays. The `tt` key on each item
# identifies what it is, so the ids stay in one place instead of bloating the YAML.
_GEAR_IDS = {
    # Berserker's / Diviner's medium armor (the stat override comes from the tab)
    'b-helm': 48087, 'b-shoulders': 48089, 'b-coat': 48085,
    'b-gloves': 48086, 'b-leggings': 48088, 'b-boots': 48084,
    'd-helm': 48087, 'd-shoulders': 48089, 'd-coat': 48085,
    'd-gloves': 48086, 'd-leggings': 48088, 'd-boots': 48084,
    # backpiece + trinkets (Ad Infinitum + stat-selectable Mist trinkets)
    'b-backpiece': 74155, 'b-accessory-1': 80002, 'b-accessory-2': 80002,
    'b-amulet': 79980, 'b-ring-1': 79982, 'b-ring-2': 79982,
    'd-backpiece': 74155, 'd-accessory-1': 80002, 'd-accessory-2': 80002,
    'd-amulet': 79980, 'd-ring-1': 79982, 'd-ring-2': 79982,
    # weapons
    'hammer': 46763, 'axe-main': 46759, 'axe-off': 46759,
    'sword': 46774, 'warhorn': 46777, 'longbow': 46765, 'shortbow': 46771,
    'staff': 46773,
    # Scrapper gear: Dragon's leggings + stat-selectable Mist trinkets (same icons as Soulbeast)
    'dr-leggings': 96230,
    'sc-backpiece': 74155, 'sc-accessory-1': 80002, 'sc-accessory-2': 80002,
    'sc-amulet': 79980, 'sc-ring-1': 79982, 'sc-ring-2': 79982,
    # relics
    'relic-dragonhunter': 100090, 'relic-claw': 103574,
    'relic-director': 109351, 'relic-brawler': 100527,
    'relic-bloodstone': 104800,
}

# Armory ids for runes, sigils, infusions and consumables.
_SUB_IDS = {
    'rune-scholar': 24836,
    'rune-fireworks': 89999,
    'rune-dragonhunter': 74978,
    'sigil-force': 24615,
    'sigil-impact': 24868,
    'sigil-bloodlust': 24575,
    'sigil-celerity-superior': 24865,
    'sigil-celerity-major': 24864,
    'sigil-serpent-slaying': 24658,
    'sigil-severance': 84505,
    'infusion-mighty': 37131,
    'food-steak': 91805,
    'food-tofu': 96793,
    'food-coriander': 12396,
    'food-steak-asparagus': 12432,
    'food-dragon-bun': 43360,
    'sharpening-stone': 9443,
    'slaying-potion': 50082,
    'jade-bot-core': 96613,
    'omnipotion': 79722,
}

_ARMORY_SIZES = {'gear': 51, 'trinket': 51, 'cons': 44, 'sub': 15, 'buff': 25}


def _armory_embed(item_id, size, stat=None, upgrades=None, infusions=None):
    attrs = ['data-armory-embed="items"', 'data-armory-ids="%d"' % int(item_id),
             'data-armory-size="%d"' % int(size)]
    if stat:
        attrs.append('data-armory-%d-stat="%d"' % (int(item_id), int(stat)))
    if upgrades:
        attrs.append('data-armory-%d-upgrades="%s"' %
                     (int(item_id), ','.join(str(int(x)) for x in upgrades)))
    if infusions:
        attrs.append('data-armory-%d-infusions="%s"' %
                     (int(item_id), ','.join(str(int(x)) for x in infusions)))
    return '<span %s></span>' % ' '.join(attrs)


def _armory_slot(item_id, slot_class, size_name, stat=None,
                 upgrades=None, infusions=None):
    return '<span class="%s">%s</span>' % (
        slot_class,
        _armory_embed(item_id, _ARMORY_SIZES[size_name], stat, upgrades,
                      infusions))


def _item_armory(item):
    """Return the armory id and the upgrade/infusion ids for a gear item."""
    tt = item.get('tt')
    icon_tt = tt
    if not icon_tt:
        for sub in item.get('subs') or []:
            if sub.get('tt'):
                icon_tt = sub['tt']
                break
    item_id = _GEAR_IDS.get(tt) or _SUB_IDS.get(icon_tt)
    upgrades, infusions = [], []
    for sub in item.get('subs') or []:
        sid = _SUB_IDS.get(sub.get('tt'))
        if not sid:
            continue
        if sub.get('tt') == 'infusion-mighty':
            infusions.append(sid)
        elif str(sub.get('tt') or '').startswith(('rune-', 'sigil-')):
            upgrades.append(sid)
    return item_id, upgrades, infusions


def _item_stat(item, tab_stat):
    slot = (item.get('slot') or '').lower()
    if slot == 'relic':
        return None
    if item.get('stat'):
        return item['stat']
    if tab_stat and slot:
        return tab_stat
    return None


def _is_slot_icon(item):
    return (item.get('icon') or '').lstrip('/').startswith('icons/gear/slot-')



def _trinket_armory_stat(item, tab_stat):
    """Mist trinkets use the 1566 stat entry for Diviner's (Ad Infinitum uses 1538)."""
    if (item.get('slot') or '').lower() == 'relic':
        return None
    if item.get('stat'):
        return item['stat']
    if not tab_stat:
        return 584 if (item.get('name') or '').startswith("Berserker") else None
    if (item.get('slot') or '').lower() == 'backpiece':
        return tab_stat
    if tab_stat == 1538:
        return 1566
    return tab_stat


def _trinket_tile_html(item, prefix, tab_stat=None):
    """Pic-2 style tile: name, icon, then the infusion line underneath."""
    name = (item.get('name') or '').strip()
    slot = item.get('slot') or ''
    item_id, upgrades, infusions = _item_armory(item)
    stat = _trinket_armory_stat(item, tab_stat)
    infs = [s for s in item.get('subs') or []
            if (s.get('tt') or '') == 'infusion-mighty']
    inf = '<div class="gear-trinket-inf-empty" aria-hidden="true"></div>'
    if infs:
        first = infs[0]
        ic = ''
        if first.get('icon'):
            iid = _SUB_IDS.get(first.get('tt'))
            if iid:
                ic = _armory_embed(iid, _ARMORY_SIZES['sub'])
            else:
                ic = '<img src="%s" alt="">' % _asset(first['icon'], prefix)
        inf_title = (first.get('text') or 'Mighty +9 Agony Infusion').strip()
        inf_label = re.sub(r'\s*Agony Infusion$', '', inf_title) or 'Mighty +9'
        inf = ('<div class="gear-trinket-inf" aria-label="%s">'
               '<span class="gear-trinket-count">%dx</span>%s'
               '<span class="gear-trinket-stat">%s</span></div>'
               % (_esc(inf_title), len(infs), ic, _esc(inf_label)))
    icon = ''
    if item.get('icon'):
        if _is_slot_icon(item):
            icon = ('<img class="gear-trinket-icon" src="%s" alt="">' %
                    _asset(item['icon'], prefix))
        elif item_id:
            icon = _armory_slot(item_id, 'gear-trinket-icon-slot', 'trinket',
                                stat, upgrades, infusions)
        else:
            icon = ('<img class="gear-trinket-icon" src="%s" alt="">' %
                    _asset(item['icon'], prefix))
    name_html = '<div class="gear-trinket-name">%s</div>' % _esc(name)
    inner = name_html + icon + inf
    slot_cls = ' is-slot' if _is_slot_icon(item) else ''
    return ('<div class="gear-trinket%s" data-slot="%s" data-name="%s">%s</div>'
            % (slot_cls, _esc(slot), _esc(name), inner))


def _cons_cell_html(item, prefix, kind, note_html=''):
    """One consumable: icon on top, the note and the item type underneath."""
    label, type_icon = _CONS_TYPES.get(kind, (item.get('name') or '', None))
    item_id, upgrades, infusions = _item_armory(item)
    icon = ''
    if item.get('icon'):
        if item_id:
            icon = _armory_slot(item_id, 'gear-cons-icon-slot', 'cons',
                                None, upgrades, infusions)
        else:
            icon = ('<img class="gear-cons-icon" src="%s" alt="">' %
                    _asset(item['icon'], prefix))
    label_icon = ''
    if type_icon:
        label_icon = ('<img class="gear-cons-type" src="%sicons/gear/%s.png" alt="">'
                      % (prefix, type_icon))
    return ('<div class="gear-cons-cell" data-kind="%s">%s'
            '<div class="gear-cons-label">%s<span>%s</span></div>%s</div>' %
            (_esc(kind), icon, label_icon, _esc(label), note_html))


_ATTR_ICONS = {
    'power': 'attr-power',
    'toughness': 'attr-toughness',
    'vitality': 'attr-vitality',
    'precision': 'attr-precision',
    'ferocity': 'attr-ferocity',
    'condition damage': 'attr-condition-damage',
    'expertise': 'attr-expertise',
    'concentration': 'attr-concentration',
    'critical chance': 'attr-critical-chance',
    'critical damage': 'attr-critical-damage',
    'healing power': 'attr-healing-power',
    'condition duration': 'attr-condition-duration',
    'boon duration': 'attr-boon-duration',
    'armor': 'attr-armor',
    'health': 'attr-health',
    'agony resistance': 'attr-agony-resistance',
    'magic find': 'attr-magic-find',
    'pet attribute bonus': 'attr-profession',
    'tool belt recharge rate': 'attr-tool-belt',
}


_ATTR_SHORT = {
    'critical chance': 'Crit. Chance',
    'critical damage': 'Crit. Damage',
    'condition damage': 'Cond. Damage',
    'condition duration': 'Cond. Duration',
    'pet attribute bonus': 'Pet Bonus',
    'tool belt recharge rate': 'Belt Recharge',
    'agony resistance': 'Agony Resist.',
}


def _attr_label(label):
    key = (label or '').strip().lower()
    return _ATTR_SHORT.get(key, label or '')


def _attr_icon(label, prefix):
    key = (label or '').strip().lower()
    name = _ATTR_ICONS.get(key, 'attr-power')
    return ('<img class="gear-attr-ic" src="%sicons/gear/%s.png" alt="" '
            'aria-hidden="true">' % (prefix, name))


def _stats_html(stats, prefix):
    rows = ''.join(
        '<div class="gear-attr" title="%s">%s'
        '<span class="gear-attr-text">'
        '<span class="gear-attr-name">%s</span>'
        '<span class="gear-attr-val">%s</span></span></div>' %
        (_esc(s.get('label')),
         _attr_icon(s.get('label'), prefix),
         _esc(_attr_label(s.get('label'))),
         _esc(s.get('value')))
        for s in stats)
    return ('<div class="gear-box gear-attributes">'
            '<div class="gear-attr-list">%s</div></div>' % rows)


def _notes_for_tab(notes, num):
    picked = []
    tab = str(num or '').lstrip('#')
    for note in notes or []:
        when = note.get('when')
        if when and str(when).lstrip('#') != tab:
            continue
        picked.append(note)
    return picked


def _note_lookup(notes, anchor):
    for note in notes or []:
        if (note.get('anchor') or '') == anchor:
            return note
    return None


def _weapon_sub_note(notes, sub_tt, group_heading, item):
    """Find a note attached to a weapon upgrade (e.g. sigil-impact or sigil-force)."""
    item_name = (item.get('name') or '').strip()
    for note in notes or []:
        anchor = note.get('anchor') or ''
        if anchor == 'sigil':
            target_tt = 'sigil-impact'
        elif anchor.startswith('sigil-'):
            target_tt = anchor
        else:
            continue
        if target_tt != sub_tt:
            continue
        if note.get('group') and (group_heading or '').strip() != note.get('group'):
            continue
        if note.get('item') and item_name != note.get('item'):
            continue
        return note
    return None


def _note_title(note):
    return _esc(note.get('title') or 'Note')


def _note_body(note, prefix=''):
    title = _note_title(note)
    raw = (note.get('body') or '').strip()
    if isinstance(raw, str) and raw:
        body = snippets.md_block(raw, prefix)
    else:
        body = ''
    return title, body


def _note_button(note, note_id):
    """Small NOTE toggle. The panel itself is rendered separately."""
    if not note:
        return ''
    title = _note_title(note)
    return ('<div class="gear-note-wrap">'
            '<button type="button" class="gear-note-btn" aria-expanded="false" '
            'aria-controls="%s" aria-label="Open %s" data-note-panel="%s">Note</button>'
            '</div>' % (note_id, title, note_id))


def _note_panel(note, note_id, prefix=''):
    """Anchored popover panel, rendered outside any tooltip owner."""
    if not note:
        return ''
    title, body = _note_body(note, prefix)
    return ('<div class="gear-note-panel" id="%s" role="dialog" '
            'aria-label="%s" hidden>'
            '<div class="gear-note-panel-head">'
            '<span class="gear-note-panel-title">%s</span>'
            '<button type="button" class="gear-note-panel-close" '
            'aria-label="Close note">&times;</button></div>'
            '<div class="gear-note-panel-body">%s</div></div>'
            % (note_id, title, title, body))


def _panel_html(tab, prefix, notes=None, stats=None, panel_index=1,
                art='assets/soulbeast-art.png', art_alt='Soulbeast'):
    cols = tab.get('columns') or []
    armor = _col_items(cols[0]) if len(cols) > 0 else []
    trinket_items = _col_items(cols[1]) if len(cols) > 1 else []
    relics = [i for i in trinket_items if (i.get('slot') or '').lower() == 'relic']
    trinkets = [i for i in trinket_items if (i.get('slot') or '').lower() != 'relic']

    weapon_groups, consumables = [], []
    if len(cols) > 2:
        for group in _col_groups(cols[2]):
            if 'weapon' in (group.get('heading') or '').lower():
                weapon_groups.append(group)
            else:
                consumables.extend(group['items'])
    consumables.extend(relics)

    note_list = _notes_for_tab(notes, tab.get('num'))
    tab_stat = tab.get('stat')

    out = []
    note_panels = []
    info_raw = (tab.get('info') or '').strip()
    if info_raw:
        info = snippets.md_inline(info_raw, prefix)
        out.append('<div class="gear-info"><span class="gear-info-icon" aria-hidden="true">i</span>'
                   '<div class="gear-info-text">%s</div></div>' % info)

    out.append('<div class="gear-layout">')

    # ---- left: armor + weapons ----
    out.append('<div class="gear-col gear-col-left">')
    out.append('<div class="gear-armor">')
    if armor:
        out.append(_box_html('', ''.join(_item_html(i, prefix, tab_stat=tab_stat) for i in armor)))
    out.append('</div>')

    out.append('<div class="gear-weapons">')
    if weapon_groups:
        inner = []
        sub_note_count = 0
        for gi, group in enumerate(weapon_groups):
            if gi > 0:
                inner.append('<div class="gear-group-gap" aria-hidden="true"></div>')
            group_heading = group.get('heading') or ''
            for item in group['items']:
                sub_notes = {}
                for sub in item.get('subs') or []:
                    stt = sub.get('tt') or ''
                    note = _weapon_sub_note(note_list, stt, group_heading, item)
                    if not note:
                        continue
                    sub_note_count += 1
                    raw_anchor = note.get('anchor') or 'sigil'
                    anchor = 'sigil' if raw_anchor == 'sigil' else raw_anchor.replace('sigil-', '')
                    note_id = 'gn%d-%s-%d' % (panel_index, anchor, sub_note_count)
                    sub_notes[stt] = _note_button(note, note_id)
                    note_panels.append(_note_panel(note, note_id, prefix))
                inner.append(_item_html(item, prefix, sub_notes=sub_notes,
                                        tab_stat=tab_stat))
        out.append(_box_html('', ''.join(inner)))
    out.append('</div>')
    out.append('</div>')

    out.append('<div class="gear-col gear-col-mid">'
               '<img class="gear-art" src="%s" alt="%s">'
               '</div>' % (_asset(art, prefix), _esc(art_alt)))

    # ---- right: attributes + trinkets + consumables ----
    out.append('<div class="gear-col gear-col-right">')
    if stats:
        out.append(_stats_html(stats, prefix))
    if trinkets:
        tiles = ''.join(_trinket_tile_html(i, prefix, tab_stat)
                        for i in trinkets)
        out.append('<div class="gear-trinkets">%s</div>' %
                   _box_html('', '<div class="gear-trinket-grid">%s</div>' % tiles))
    if consumables:
        cells = []
        for item in consumables:
            slot = (item.get('slot') or '').lower()
            name = (item.get('name') or '').strip().lower()
            if slot == 'relic':
                kind = 'relic'
            elif name in ('food', 'utility'):
                kind = name
            else:
                kind = 'item'
            note = _note_lookup(note_list, kind) if kind in ('food', 'utility') else None
            if kind == 'relic':
                rel_note = _note_lookup(note_list, 'relic')
                if rel_note:
                    item_name = (item.get('name') or '').strip()
                    match = rel_note.get('match')
                    if isinstance(match, list):
                        matched = item_name in match
                    elif match:
                        matched = item_name == match
                    else:
                        matched = item_name == 'Relic of the Dragonhunter'
                    if matched:
                        note = rel_note
            note_html = ''
            if note:
                note_id = 'gn%d-%s' % (panel_index, kind)
                note_html = _note_button(note, note_id)
                note_panels.append(_note_panel(note, note_id, prefix))
            cells.append(_cons_cell_html(item, prefix, kind, note_html))
        out.append('<div class="gear-consumables"><div class="gear-box gear-box-plain gear-cons-strip">%s</div></div>'
                   % ''.join(cells))
    out.append('</div>')

    out.append('</div>')
    out.extend(note_panels)
    return ''.join(out)


def render_gear(tabs, prefix, note='', buffs=None, notes=None, food_notes='', relic_note='', stats=None,
                art='assets/soulbeast-art.png', art_alt='Soulbeast'):
    """Render the full gear-tabs block. No newlines: keeps Markdown parsing safe."""
    tabs = [t for t in (tabs or []) if isinstance(t, dict)]
    if not tabs:
        return ''
    out = ['<div class="gear-tabs">']
    for i, tab in enumerate(tabs, 1):
        checked = ' checked' if i == 1 else ''
        out.append('<input type="radio" name="gear-tab" id="gt%d"%s>' % (i, checked))
    out.append('<input type="checkbox" id="show-inf" autocomplete="off">')
    out.append('<div class="gear-tablist">')
    for i, tab in enumerate(tabs, 1):
        num = _esc(tab.get('num'))
        label = (' <small>%s</small>' % _esc(tab['label'])) if tab.get('label') else ''
        out.append('<label for="gt%d">%s%s</label>' % (i, num, label))
    if buffs:
        out.append('<span class="gear-buffs">')
        for buff in buffs:
            out.append(_buff_html(buff, prefix))
        out.append('</span>')
    out.append('<label for="show-inf" class="inf-toggle">Show Infusions</label>')
    out.append('</div>')
    for i, tab in enumerate(tabs, 1):
        out.append('<div class="gear-panel" id="gp%d">' % i)
        out.append(_panel_html(tab, prefix, notes, stats, i, art, art_alt))
        out.append('</div>')
    out.append('</div>')
    return ''.join(out)


def _prefix_for(src_path):
    """Relative prefix from a page's output URL back to the site root."""
    parts = src_path.replace('\\', '/').split('/')[:-1]
    if not parts:
        return ''
    return '../' * (len(parts) + 1)


FRONT_MATTER = re.compile(r'^---\r?\n(.*?)\r?\n---\r?\n', re.S)


def _front_matter(path):
    try:
        with open(path, encoding='utf-8') as fh:
            raw = fh.read()
    except OSError:
        return {}
    m = FRONT_MATTER.match(raw)
    if not m or yaml is None:
        return {}
    try:
        return yaml.safe_load(m.group(1)) or {}
    except Exception:
        return {}


def _gear_for(page, name, config):
    """Prefer gear stored in the base build's front matter, then legacy YAML."""
    meta = getattr(page, 'meta', None) or {}
    if isinstance(meta.get('gear'), dict):
        return meta['gear']
    base = meta.get('base_slug') or name
    abs_src = getattr(page.file, 'abs_src_path', None)
    if abs_src:
        candidate = os.path.join(os.path.dirname(abs_src), '%s.md' % base)
        data = _front_matter(candidate)
        if isinstance(data.get('gear'), dict):
            return data['gear']
    config_path = config.get('config_file_path') or 'mkdocs.yml'
    root = os.path.dirname(os.path.abspath(config_path))
    path = os.path.join(root, 'data', 'builds', name + '.yml')
    if not os.path.exists(path):
        return {}
    with open(path, encoding='utf-8') as fh:
        return (yaml.safe_load(fh) or {}).get('gear') or {}


def _note_card_html(note, prefix=''):
    title, body = _note_body(note, prefix)
    return ('<div class="bld-note bld-weapon-note">'
            '<div class="note-title">%s</div>'
            '<div class="note-body">%s</div></div>' % (title, body))


def _translate_gear_html(markup):
    replacements = {
        '<small>Main</small>': '<small>Principal</small>',
        '<small>Pre-cast</small>': '<small>Preparación previa</small>',
        '>Show Infusions</label>': '>Mostrar infusiones</label>',
        '<span>Food</span>': '<span>Comida</span>',
        '<span>Utility</span>': '<span>Utilidad</span>',
        '<span>Relic</span>': '<span>Reliquia</span>',
        '>Note</button>': '>Nota</button>',
        'aria-label="Open ': 'aria-label="Abrir ',
        'aria-label="Close note"': 'aria-label="Cerrar nota"',
        'title="Power"': 'title="Potencia"',
        'title="Pet Attribute Bonus"': 'title="Bono de atributos de mascota"',
        'title="Toughness"': 'title="Dureza"',
        'title="Armor"': 'title="Armadura"',
        'title="Vitality"': 'title="Vitalidad"',
        'title="Health"': 'title="Salud"',
        'title="Precision"': 'title="Precisión"',
        'title="Critical Chance"': 'title="Probabilidad de crítico"',
        'title="Ferocity"': 'title="Ferocidad"',
        'title="Critical Damage"': 'title="Daño crítico"',
        'title="Condition Damage"': 'title="Daño de condición"',
        'title="Healing Power"': 'title="Poder de curación"',
        'title="Expertise"': 'title="Pericia"',
        'title="Condition Duration"': 'title="Duración de condición"',
        'title="Concentration"': 'title="Concentración"',
        'title="Boon Duration"': 'title="Duración de bendiciones"',
        'title="Agony Resistance"': 'title="Resistencia a la agonía"',
        'title="Magic Find"': 'title="Hallazgo mágico"',
    }
    for source, target in replacements.items():
        markup = markup.replace(source, target)
    return markup


def on_page_markdown(markdown, page, config, files):
    if '<!-- gear:' not in markdown and '<!-- gear-note:' not in markdown:
        return markdown
    spanish = page.file.src_path.endswith('-es.md')

    prefix = _prefix_for(page.file.src_path)

    def replace(match):
        name = match.group(1)
        gear = _gear_for(page, name, config)
        tabs = gear.get('tabs') or []
        note = gear.get('note') or ''
        buffs = gear.get('buffs') or []
        notes = (gear.get('notes_es') if spanish else gear.get('notes')) or []
        food_notes = gear.get('food_notes') or ''
        relic_note = gear.get('relic_note') or ''
        stats = gear.get('stats') or []
        art = gear.get('art') or 'assets/soulbeast-art.png'
        art_alt = gear.get('art_alt') or 'Soulbeast'
        markup = render_gear(tabs, prefix, note, buffs, notes, food_notes, relic_note, stats,
                             art, art_alt)
        return _translate_gear_html(markup) if spanish else markup

    def replace_note(match):
        name, anchor = match.group(1), match.group(2)
        gear = _gear_for(page, name, config)
        notes = (gear.get('notes_es') if spanish else gear.get('notes')) or []
        note = _note_lookup(notes, anchor)
        if not note:
            return ''
        markup = _note_card_html(note, prefix)
        return _translate_gear_html(markup) if spanish else markup

    markdown = MARKER.sub(replace, markdown)
    return NOTE_MARKER.sub(replace_note, markdown)
