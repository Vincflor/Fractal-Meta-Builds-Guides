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
    if buff.get('qna'):
        return ('<span class="gear-buff gear-buff-qna" data-tt="%s" '
                'role="img" aria-label="%s">?</span>' % (tt, name))
    if not buff.get('icon'):
        return ''
    return ('<img class="gear-buff" src="%s%s" alt="%s" data-tt="%s">' %
            (prefix, buff['icon'].lstrip('/'), name, tt))


def _column_html(col, prefix, default_heading=None):
    out = ['<div class="gear-col">']
    blocks = col.get('blocks') or []
    has_heading = any('heading' in block for block in blocks)
    if default_heading and not has_heading:
        out.append('<div class="gear-heading">%s</div>' % _esc(default_heading))
    for block in blocks:
        if 'heading' in block:
            out.append('<div class="gear-heading">%s</div>' % _esc(block['heading']))
        else:
            for item in block.get('items') or []:
                out.append(_item_html(item, prefix))
    out.append('</div>')
    return ''.join(out)


def render_gear(tabs, prefix, note='', buffs=None):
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
        out.append('<div class="gear-grid">')
        column_headings = ['Armor', 'Trinkets']
        for idx, col in enumerate(tab.get('columns') or []):
            heading = column_headings[idx] if idx < len(column_headings) else None
            out.append(_column_html(col, prefix, heading))
        out.append('</div></div>')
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
        prefix = _prefix_for(page.file.src_path)
        return render_gear(tabs, prefix, note, buffs)

    return MARKER.sub(replace, markdown)
