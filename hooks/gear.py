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

MARKER = re.compile(r'<!--\s*gear:\s*([A-Za-z0-9_-]+)\s*-->')
NOTE_MARKER = re.compile(
    r'<!--\s*gear-note:\s*([A-Za-z0-9_-]+)\s+([A-Za-z0-9_-]+)\s*-->')


def _esc(value):
    return html.escape(value or '', quote=False)


def _img(src, prefix, cls=None):
    attr = ' class="%s"' % cls if cls else ''
    return '<img%s src="%s%s" alt="">' % (attr, prefix, src.lstrip('/'))


def _name_html(item, note=''):
    name = _esc(item.get('name'))
    slot = item.get('slot')
    out = '%s%s' % (name, note or '')
    if slot:
        out += ' <span class="gear-slot">%s</span>' % _esc(slot)
    return out


def _item_content(item, prefix, sub_note=None, sub_note_tt='sigil-impact', name_note=''):
    """Everything inside an item row, without the row wrapper."""
    tt = item.get('tt')
    generic = bool(tt and re.match(r'^(b|d)-', tt))
    icon_tt = tt
    if not icon_tt:
        for sub in item.get('subs') or []:
            if sub.get('tt'):
                icon_tt = sub['tt']
                break
    out = []
    if item.get('icon'):
        icon_attr = (' data-tt="%s"' % _esc(icon_tt)) if icon_tt else ''
        out.append('<img class="gear-icon" src="%s%s" alt=""%s>' %
                   (prefix, item['icon'].lstrip('/'), icon_attr))
    out.append('<div class="gear-text"><div class="gear-name"')
    if tt and not generic:
        out.append(' data-tt="%s"' % _esc(tt))
    out.append('>%s</div>' % _name_html(item, name_note))
    for sub in item.get('subs') or []:
        out.append('<div class="gear-sub"')
        if sub.get('tt'):
            out.append(' data-tt="%s"' % _esc(sub['tt']))
        out.append('>')
        if sub.get('icon'):
            out.append(_img(sub['icon'], prefix))
        out.append('%s' % _esc(sub.get('text')))
        if sub_note and sub.get('tt') == sub_note_tt:
            out.append(sub_note)
        out.append('</div>')
    out.append('</div>')
    return ''.join(out)


def _item_classes(item):
    classes = 'gear-item'
    if item.get('icon'):
        classes += ' has-icon'
    if item.get('blank'):
        classes += ' is-blank'
    return classes


def _item_html(item, prefix, sub_note=None, sub_note_tt='sigil-impact', name_note=''):
    return '<div class="%s">%s</div>' % (
        _item_classes(item),
        _item_content(item, prefix, sub_note, sub_note_tt, name_note))


def _buff_html(buff, prefix):
    name = _esc(buff.get('name'))
    tt = _esc(buff.get('tt'))
    if not buff.get('icon'):
        return ''
    return ('<img class="gear-buff" src="%s%s" alt="%s" data-tt="%s">' %
            (prefix, buff['icon'].lstrip('/'), name, tt))


def _col_items(col):
    items = []
    for block in (col or {}).get('blocks') or []:
        items.extend(block.get('items') or [])
    return items


def _col_groups(col):
    """Flatten a column into ordered (heading, items) groups."""
    groups = []
    current = None
    for block in (col or {}).get('blocks') or []:
        if 'heading' in block:
            current = {'heading': block.get('heading'), 'items': []}
            groups.append(current)
        else:
            if current is None:
                current = {'heading': None, 'items': []}
                groups.append(current)
            current['items'].extend(block.get('items') or [])
    return groups


def _box_html(title, inner):
    head = ('<div class="gear-box-title">%s</div>' % _esc(title)) if title else ''
    return '<div class="gear-box">%s%s</div>' % (head, inner)


_CONS_TYPES = {
    'food': ('Food', 'nourishment-food'),
    'utility': ('Utility', 'nourishment-utility'),
    'relic': ('Relic', None),
}


def _trinket_tile_html(item, prefix, index=0):
    """Pic-2 style tile: infusion line, name and a large icon.

    The first grid row keeps the infusion line on top; the second row puts it
    underneath so the text mirrors around the middle of the 3x2 grid.
    """
    name = (item.get('name') or '').strip()
    short = re.sub(r"['\u2019]s$", '', name)
    slot = item.get('slot') or ''
    tt = item.get('tt')
    infs = [s for s in item.get('subs') or []
            if (s.get('tt') or '') == 'infusion-mighty']
    inf = ''
    if infs:
        first = infs[0]
        ic = ''
        if first.get('icon'):
            ic = '<img src="%s%s" alt="">' % (prefix, first['icon'].lstrip('/'))
        inf = ('<div class="gear-trinket-inf" data-tt="infusion-mighty">'
               '<span class="gear-trinket-count">%dx</span>%s'
               '<span class="gear-trinket-stat">Mighty +9</span></div>'
               % (len(infs), ic))
    icon = ''
    if item.get('icon'):
        attr = (' data-tt="%s"' % _esc(tt)) if tt else ''
        icon = ('<img class="gear-trinket-icon" src="%s%s" alt=""%s>' %
                (prefix, item['icon'].lstrip('/'), attr))
    name_html = '<div class="gear-trinket-name">%s</div>' % _esc(short)
    inner = (inf + name_html + icon) if index < 3 else (icon + name_html + inf)
    return ('<div class="gear-trinket" data-slot="%s" data-name="%s">%s</div>'
            % (_esc(slot), _esc(name), inner))


def _cons_cell_html(item, prefix, kind, note_html=''):
    """One consumable: icon on top, the note and the item type underneath."""
    label, type_icon = _CONS_TYPES.get(kind, (item.get('name') or '', None))
    tt = item.get('tt')
    if not tt:
        for sub in item.get('subs') or []:
            if sub.get('tt'):
                tt = sub['tt']
                break
    icon = ''
    if item.get('icon'):
        attr = (' data-tt="%s"' % _esc(tt)) if tt else ''
        icon = ('<img class="gear-cons-icon" src="%s%s" alt=""%s>' %
                (prefix, item['icon'].lstrip('/'), attr))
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
}


def _attr_icon(label, prefix):
    key = (label or '').strip().lower()
    name = _ATTR_ICONS.get(key, 'attr-power')
    return ('<img class="gear-attr-ic" src="%sicons/gear/%s.png" alt="" '
            'aria-hidden="true">' % (prefix, name))


def _stats_html(stats, prefix):
    rows = ''.join(
        '<div class="gear-attr" title="%s">%s'
        '<span class="gear-attr-name">%s</span>'
        '<span class="gear-attr-val">%s</span></div>' %
        (_esc(s.get('label')),
         _attr_icon(s.get('label'), prefix),
         _esc(s.get('label')), _esc(s.get('value')))
        for s in stats)
    return ('<div class="gear-box gear-attributes">'
            '<div class="gear-attr-head">Attributes</div>'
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


def _note_body(note):
    title = _esc(note.get('title') or 'Note')
    body = (note.get('body') or '').strip().replace('\n', ' ')
    return title, body


def _note_button(note, note_id):
    """Small NOTE toggle. The panel itself is rendered separately."""
    if not note:
        return ''
    title, _body = _note_body(note)
    return ('<div class="gear-note-wrap">'
            '<button type="button" class="gear-note-btn" aria-expanded="false" '
            'aria-controls="%s" aria-label="Open %s" data-note-panel="%s">Note</button>'
            '</div>' % (note_id, title, note_id))


def _note_panel(note, note_id):
    """Anchored popover panel, rendered outside any tooltip owner."""
    if not note:
        return ''
    title, body = _note_body(note)
    return ('<div class="gear-note-panel" id="%s" role="dialog" '
            'aria-label="%s" hidden>'
            '<div class="gear-note-panel-head">'
            '<span class="gear-note-panel-title">%s</span>'
            '<button type="button" class="gear-note-panel-close" '
            'aria-label="Close note">&times;</button></div>'
            '<div class="gear-note-panel-body">%s</div></div>'
            % (note_id, title, title, body))


def _panel_html(tab, prefix, notes=None, stats=None, panel_index=1):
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
    sigil_note = _note_lookup(note_list, 'sigil')

    out = []
    note_panels = []
    info = (tab.get('info') or '').strip().replace('\n', ' ')
    if info:
        out.append('<div class="gear-info"><span class="gear-info-icon" aria-hidden="true">i</span>'
                   '<div class="gear-info-text">%s</div></div>' % info)

    out.append('<div class="gear-layout">')

    # ---- left: armor + weapons ----
    out.append('<div class="gear-col gear-col-left">')
    out.append('<div class="gear-armor">')
    if armor:
        out.append(_box_html('', ''.join(_item_html(i, prefix) for i in armor)))
    out.append('</div>')

    out.append('<div class="gear-weapons">')
    if weapon_groups:
        inner = []
        sigil_count = 0
        for group in weapon_groups:
            heading = (group.get('heading') or '').strip()
            if heading:
                inner.append('<div class="gear-subhead"><span class="gear-subhead-label">%s</span></div>'
                             % _esc(heading))
            for item in group['items']:
                sub_note = None
                has_impact = any((s.get('tt') or '') == 'sigil-impact'
                                 for s in item.get('subs') or [])
                if sigil_note and has_impact:
                    sigil_count += 1
                    note_id = 'gn%d-sigil-%d' % (panel_index, sigil_count)
                    sub_note = _note_button(sigil_note, note_id)
                    note_panels.append(_note_panel(sigil_note, note_id))
                inner.append(_item_html(item, prefix, sub_note))
        out.append(_box_html('', ''.join(inner)))
    out.append('</div>')
    out.append('</div>')

    out.append('<div class="gear-col gear-col-mid">'
               '<img class="gear-art" src="%sassets/soulbeast-art.png" alt="Soulbeast">'
               '</div>' % prefix)

    # ---- right: attributes + trinkets + consumables ----
    out.append('<div class="gear-col gear-col-right">')
    if stats:
        out.append(_stats_html(stats, prefix))
    if trinkets:
        tiles = ''.join(_trinket_tile_html(i, prefix, n)
                        for n, i in enumerate(trinkets))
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
            note_html = ''
            if note:
                note_id = 'gn%d-%s' % (panel_index, kind)
                note_html = _note_button(note, note_id)
                note_panels.append(_note_panel(note, note_id))
            cells.append(_cons_cell_html(item, prefix, kind, note_html))
        out.append('<div class="gear-consumables"><div class="gear-box gear-box-plain gear-cons-strip">%s</div></div>'
                   % ''.join(cells))
    out.append('</div>')

    out.append('</div>')
    out.extend(note_panels)
    return ''.join(out)


def render_gear(tabs, prefix, note='', buffs=None, notes=None, food_notes='', relic_note='', stats=None):
    """Render the full gear-tabs block. No newlines: keeps Markdown parsing safe."""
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
        out.append(_panel_html(tab, prefix, notes, stats, i))
        out.append('</div>')
    out.append('</div>')
    return ''.join(out)


def _prefix_for(src_path):
    """Relative prefix from a page's output URL back to the site root."""
    parts = src_path.replace('\\', '/').split('/')[:-1]
    if not parts:
        return ''
    return '../' * (len(parts) + 1)


def _load(config, name):
    config_path = config.get('config_file_path') or 'mkdocs.yml'
    base = os.path.dirname(os.path.abspath(config_path))
    path = os.path.join(base, 'data', 'builds', name + '.yml')
    with open(path, encoding='utf-8') as fh:
        return yaml.safe_load(fh)


def _note_card_html(note):
    title, body = _note_body(note)
    return ('<div class="bld-note bld-weapon-note">'
            '<div class="note-title">%s</div>'
            '<div class="note-body">%s</div></div>' % (title, body))


def on_page_markdown(markdown, page, config, files):
    if '<!-- gear:' not in markdown and '<!-- gear-note:' not in markdown:
        return markdown

    def replace(match):
        name = match.group(1)
        data = _load(config, name)
        gear = data.get('gear') or {}
        tabs = gear.get('tabs') or []
        note = gear.get('note') or ''
        buffs = gear.get('buffs') or []
        notes = gear.get('notes') or []
        food_notes = gear.get('food_notes') or ''
        relic_note = gear.get('relic_note') or ''
        stats = gear.get('stats') or []
        prefix = _prefix_for(page.file.src_path)
        return render_gear(tabs, prefix, note, buffs, notes, food_notes, relic_note, stats)

    def replace_note(match):
        name, anchor = match.group(1), match.group(2)
        data = _load(config, name)
        notes = (data.get('gear') or {}).get('notes') or []
        note = _note_lookup(notes, anchor)
        if not note:
            return ''
        return _note_card_html(note)

    markdown = MARKER.sub(replace, markdown)
    return NOTE_MARKER.sub(replace_note, markdown)
