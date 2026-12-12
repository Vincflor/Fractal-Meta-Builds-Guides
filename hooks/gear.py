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


def _tile_html(item, prefix):
    """Pic-2 style tile: icon on top, name underneath."""
    classes = 'gear-tile'
    if item.get('blank'):
        classes += ' is-blank'
    name = item.get('name') or ''
    slot = item.get('slot') or ''
    if slot.lower() == 'relic':
        name = 'Relic'
    tt = item.get('tt')
    if not tt:
        for sub in item.get('subs') or []:
            if sub.get('tt'):
                tt = sub['tt']
                break
    out = ['<div class="%s" data-slot="%s"%s>' % (classes, _esc(slot),
           (' data-tt="%s"' % _esc(tt)) if tt else '')]
    out.append('<div class="gear-tile-name">%s</div>' % _esc(name))
    if item.get('icon'):
        out.append('<img class="gear-tile-icon" src="%s%s" alt="">' %
                   (prefix, item['icon'].lstrip('/')))
    else:
        out.append('<span class="gear-tile-blank"></span>')

    lines = []
    for sub in item.get('subs') or []:
        text = sub.get('text') or ''
        for line in lines:
            if line['text'] == text:
                line['count'] += 1
                break
        else:
            lines.append({'text': text, 'count': 1, 'sub': sub})
    if slot.lower() == 'relic' and item.get('name'):
        lines.append({'text': item['name'], 'count': 1, 'sub': {'tt': item.get('tt'), 'icon': None}})
    if lines:
        out.append('<div class="gear-tile-subs">')
        for line in lines:
            sub = line['sub']
            attr = (' data-tt="%s"' % _esc(sub['tt'])) if sub.get('tt') else ''
            if line['count'] > 1:
                attr += ' data-count="%d"' % line['count']
            ic = ''
            if sub.get('icon'):
                ic = '<img src="%s%s" alt="">' % (prefix, sub['icon'].lstrip('/'))
            out.append('<div class="gear-tile-sub"%s>%s<span>%s</span></div>' %
                       (attr, ic, _esc(line['text'])))
        out.append('</div>')
    out.append('</div>')
    return ''.join(out)


_ATTR_ICONS = {
    'power': '<path d="M13 2 5 13h5l-1 9 8-12h-5l1-8z" fill="currentColor" stroke="none"/>',
    'precision': '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3"/>',
    'toughness': '<path d="M12 3l7 3v5.5c0 4.8-3.4 7.9-7 9.5-3.6-1.6-7-4.7-7-9.5V6z"/>',
    'vitality': '<path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 4.6-7 9-7 9z"/>',
    'ferocity': '<path d="M6 4l3 16M12 4l3 16M18 5l2.5 13"/>',
    'condition damage': '<path d="M12 3s6 6.8 6 10.8A6 6 0 0 1 6 13.8C6 9.8 12 3 12 3z"/>',
    'expertise': '<path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/>',
    'concentration': '<circle cx="12" cy="12" r="8"/><path d="M12 8v8M8 12h8"/>',
    'critical chance': '<path d="M12 3l2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4z"/>',
    'critical damage': '<path d="M12 3l2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4z" fill="currentColor" stroke="none"/>',
    'healing power': '<path d="M12 5v14M5 12h14"/>',
    'condition duration': '<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3.2 1.9"/>',
    'boon duration': '<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4h-4"/>',
}


def _attr_svg(label):
    key = (label or '').strip().lower()
    body = _ATTR_ICONS.get(key, '<circle cx="12" cy="12" r="7"/>')
    return ('<svg class="gear-attr-ic" viewBox="0 0 24 24" aria-hidden="true" '
            'focusable="false">%s</svg>' % body)


def _stats_html(stats):
    half = (len(stats) + 1) // 2
    cols = []
    for group in (stats[:half], stats[half:]):
        rows = ''.join(
            '<div class="gear-attr" title="%s" aria-label="%s">%s'
            '<span class="gear-attr-val">%s</span></div>' %
            (_esc(s.get('label')), _esc(s.get('label')),
             _attr_svg(s.get('label')), _esc(s.get('value')))
            for s in group)
        cols.append('<div class="gear-attr-col">%s</div>' % rows)
    return '<div class="gear-box gear-attributes">' \
           '<div class="gear-attr-list">%s</div></div>' % ''.join(cols)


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


def _consumable_item(item):
    """Relic rows read as "Relic" with the actual relic name underneath."""
    if (item.get('slot') or '').lower() != 'relic':
        return item
    name = item.get('name') or ''
    if name == 'Relic':
        return item
    new = dict(item)
    new['name'] = 'Relic'
    new['slot'] = None
    subs = list(item.get('subs') or [])
    subs.append({'text': name, 'tt': item.get('tt'), 'icon': None})
    new['subs'] = subs
    return new


def _cons_row_html(item, prefix, name_note=''):
    item = _consumable_item(item)
    classes = _item_classes(item) + ' gear-cons-item'
    return '<div class="%s">%s</div>' % (
        classes, _item_content(item, prefix, name_note=name_note))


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
            low = (group.get('heading') or '').lower()
            anchor = 'weapon-1' if 'primary' in low else ('weapon-2' if 'secondary' in low else None)
            group_note = _note_lookup(note_list, anchor) if anchor else None
            for pos, item in enumerate(group['items']):
                name_note = ''
                if pos == 0 and group_note and anchor:
                    note_id = 'gn%d-%s' % (panel_index, anchor)
                    name_note = _note_button(group_note, note_id)
                    note_panels.append(_note_panel(group_note, note_id))
                sub_note = None
                has_impact = any((s.get('tt') or '') == 'sigil-impact'
                                 for s in item.get('subs') or [])
                if sigil_note and has_impact:
                    sigil_count += 1
                    note_id = 'gn%d-sigil-%d' % (panel_index, sigil_count)
                    sub_note = _note_button(sigil_note, note_id)
                    note_panels.append(_note_panel(sigil_note, note_id))
                inner.append(_item_html(item, prefix, sub_note, name_note=name_note))
        out.append(_box_html('', ''.join(inner)))
    out.append('</div>')
    out.append('</div>')

    # ---- middle: intentionally blank for now ----
    out.append('<div class="gear-col gear-col-mid"></div>')

    # ---- right: attributes + trinkets + consumables ----
    out.append('<div class="gear-col gear-col-right">')
    if stats:
        out.append(_stats_html(stats))
    if trinkets:
        tiles = ''.join(_tile_html(i, prefix) for i in trinkets)
        out.append('<div class="gear-trinkets">%s</div>' %
                   _box_html('', '<div class="gear-tiles">%s</div>' % tiles))
    if consumables:
        rows = []
        for item in consumables:
            slot = (item.get('slot') or '').lower()
            name = (item.get('name') or '').strip().lower()
            anchor = 'relic' if slot == 'relic' else ('food' if name == 'food' else None)
            note = _note_lookup(note_list, anchor) if anchor else None
            name_note = ''
            if note:
                note_id = 'gn%d-%s' % (panel_index, anchor)
                name_note = _note_button(note, note_id)
                note_panels.append(_note_panel(note, note_id))
            rows.append(_cons_row_html(item, prefix, name_note))
        out.append('<div class="gear-consumables"><div class="gear-box gear-box-plain">%s</div></div>'
                   % ''.join(rows))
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


def on_page_markdown(markdown, page, config, files):
    if '<!-- gear:' not in markdown:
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

    return MARKER.sub(replace, markdown)
