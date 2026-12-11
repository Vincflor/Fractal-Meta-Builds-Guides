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


def _name_html(item):
    name = _esc(item.get('name'))
    slot = item.get('slot')
    if slot:
        return '%s <span class="gear-slot">%s</span>' % (name, _esc(slot))
    return name


def _item_html(item, prefix):
    classes = 'gear-item'
    if item.get('icon'):
        classes += ' has-icon'
    if item.get('blank'):
        classes += ' is-blank'
    tt = item.get('tt')
    generic = bool(tt and re.match(r'^(b|d)-', tt))
    icon_tt = tt
    if not icon_tt:
        for sub in item.get('subs') or []:
            if sub.get('tt'):
                icon_tt = sub['tt']
                break
    out = ['<div class="%s">' % classes]
    if item.get('icon'):
        icon_attr = (' data-tt="%s"' % _esc(icon_tt)) if icon_tt else ''
        out.append('<img class="gear-icon" src="%s%s" alt=""%s>' %
                   (prefix, item['icon'].lstrip('/'), icon_attr))
    out.append('<div class="gear-text"><div class="gear-name"')
    if tt and not generic:
        out.append(' data-tt="%s"' % _esc(tt))
    out.append('>%s</div>' % _name_html(item))
    for sub in item.get('subs') or []:
        out.append('<div class="gear-sub"')
        if sub.get('tt'):
            out.append(' data-tt="%s"' % _esc(sub['tt']))
        out.append('>')
        if sub.get('icon'):
            out.append(_img(sub['icon'], prefix))
        out.append('%s</div>' % _esc(sub.get('text')))
    out.append('</div></div>')
    return ''.join(out)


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
    return ('<div class="gear-box"><div class="gear-box-title">%s</div>%s</div>'
            % (_esc(title), inner))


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


def _stats_html(stats):
    rows = ''.join(
        '<div class="gear-stat"><span class="gear-stat-label">%s</span>'
        '<span class="gear-stat-value">%s</span></div>' %
        (_esc(s.get('label')), _esc(s.get('value'))) for s in stats)
    return '<div class="gear-box gear-stats"><div class="gear-box-title">Stats</div>' \
           '<div class="gear-stat-list">%s</div></div>' % rows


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


def _panel_html(tab, prefix, notes='', food_notes='', relic_note='', stats=None):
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

    has_notes = bool(notes or food_notes or relic_note)
    out = ['<div class="gear-layout%s">' % ('' if has_notes else ' gear-lite')]

    # ---- left: armor + weapons ----
    out.append('<div class="gear-col gear-col-left">')
    out.append('<div class="gear-armor">')
    if armor:
        out.append(_box_html('Armor', ''.join(_item_html(i, prefix) for i in armor)))
    out.append('</div>')

    out.append('<div class="gear-weapons">')
    if weapon_groups:
        inner = []
        for group in weapon_groups:
            if group.get('heading'):
                inner.append('<div class="gear-subhead">%s</div>' % _esc(group['heading']))
            inner.extend(_item_html(i, prefix) for i in group['items'])
        out.append(_box_html('Weapons', ''.join(inner)))
    out.append('</div>')
    out.append('</div>')

    # ---- middle: weapon note, then relic + food notes ----
    if has_notes:
        out.append('<div class="gear-col gear-col-mid">')
        if notes:
            out.append('<div class="gear-weapon-notes">%s</div>' % notes.replace('\n', ' '))
        if relic_note or food_notes:
            out.append('<div class="gear-note-row">')
            if relic_note:
                out.append('<div class="gear-relic-notes">%s</div>' % relic_note.replace('\n', ' '))
            if food_notes:
                out.append('<div class="gear-food-notes">%s</div>' % food_notes.replace('\n', ' '))
            out.append('</div>')
        out.append('</div>')

    # ---- right: stats + trinkets + consumables ----
    out.append('<div class="gear-col gear-col-right">')
    if stats:
        out.append(_stats_html(stats))
    if trinkets:
        tiles = ''.join(_tile_html(i, prefix) for i in trinkets)
        out.append('<div class="gear-trinkets">%s</div>' %
                   _box_html('Trinkets and rings', '<div class="gear-tiles">%s</div>' % tiles))
    if consumables:
        rows = ''.join(_item_html(_consumable_item(i), prefix) for i in consumables)
        out.append('<div class="gear-consumables"><div class="gear-box gear-box-plain">%s</div></div>'
                   % rows)
    out.append('</div>')

    out.append('</div>')
    return ''.join(out)


def render_gear(tabs, prefix, note='', buffs=None, notes='', food_notes='', relic_note='', stats=None):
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
        tab_note = tab.get('note') or (note if i == 1 else '')
        if tab_note:
            out.append(tab_note.replace('\n', ' '))
        out.append(_panel_html(tab, prefix,
                               notes if i == 1 else '',
                               food_notes if i == 1 else '',
                               relic_note if i == 1 else '',
                               stats))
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
        notes = gear.get('notes') or ''
        food_notes = gear.get('food_notes') or ''
        relic_note = gear.get('relic_note') or ''
        stats = gear.get('stats') or []
        prefix = _prefix_for(page.file.src_path)
        return render_gear(tabs, prefix, note, buffs, notes, food_notes, relic_note, stats)

    return MARKER.sub(replace, markdown)
