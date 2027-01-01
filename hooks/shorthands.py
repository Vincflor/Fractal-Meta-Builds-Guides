"""Compact {{...}} tooltip / icon shorthand shared by build and gear hooks.

Tokens are replaced before Markdown rendering. Examples:
    {{sic-em}}                    inline tooltip with glossary label/icon
    {{sic-em|Sic 'Em!}}           override the visible label (e.g. translations)
    {{cc:daze|Aturdimiento}}      status-control icon with a label
    {{cnd:chilled}}               condition icon with a label
    {{icon:storm-spirit}}         small icon-only tooltip used in rotations
    {{trait:predators-cunning}}   big trait icon tile
    {{cons:sigil-force}}          boss consumable icon in route reference
    {{bar:we-heal-as-one}}        boss opener skill icon in route reference
    {{plain:detonate}}            inline icon + label without a tooltip
    {{text:skill|Custom label}}   coloured text without an icon/tooltip
    {{strip:weapon=Hammer;unleashed=2,4,5}}   weapon skill strip placeholder
    {{plus}}                      styled plus separator
    [[tip: optional tip text]]    tip box inside a rotation step (can contain {{...}})
"""
import html
import os
import re

import yaml

try:
    from mkdocs.utils import get_relative_url  # noqa: F401
except Exception:  # pragma: no cover
    pass

AUTO_GIF = ('data:image/gif;base64,'
            'R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==')
BASE_PREFIX = '/Fractal-Meta-Builds-Guides/'
TOKEN_RE = re.compile(r'\{\{([^{}\n]+)\}\}')
TIP_RE = re.compile(r'\[\[tip:(.*?)\]\]', re.S)
_GLOSSARY = None
_GLOSSARY_PATH = None

KIND_CLASS = {
    'skill': 't-skill',
    'boon': 't-boon',
    'item': 't-item',
    'sigil': 't-sigil',
    'effect': 't-effect',
    'cc': 't-cc',
    'attr': 't-attr',
}


def _glossary_path():
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    return os.path.join(root, 'data', 'glossary.yml')


def glossary():
    global _GLOSSARY, _GLOSSARY_PATH
    path = _glossary_path()
    try:
        mtime = os.path.getmtime(path)
    except OSError:
        return {}
    if _GLOSSARY is None or _GLOSSARY_PATH != (path, mtime):
        with open(path, encoding='utf-8') as fh:
            _GLOSSARY = yaml.safe_load(fh) or {}
        _GLOSSARY_PATH = (path, mtime)
    return _GLOSSARY


def asset(path, prefix=''):
    """Turn a docs-root or Sveltia media path into a working relative URL."""
    if not path:
        return ''
    path = str(path).strip()
    if path.startswith(('http://', 'https://', '//', 'data:')):
        return path
    if path.startswith(BASE_PREFIX):
        path = path[len(BASE_PREFIX):]
    if path.startswith('/'):
        path = path[1:]
    if path.startswith('../'):
        return path
    return prefix + path


def humanize(key):
    return ' '.join(w.capitalize() for w in key.replace('_', '-').split('-') if w)


def _esc(value, quote=False):
    return html.escape(str(value if value is not None else ''), quote=quote)


def _img(src, prefix, cls='inline-icon', auto=False):
    if src:
        return '<img class="%s" src="%s" alt="">' % (
            cls, _esc(asset(src, prefix), quote=True))
    if auto:
        return '<img class="%s auto-icon" src="%s" alt="">' % (cls, AUTO_GIF)
    return ''


_NAMED = {
    'label': 'label', 'short': 'short', 'kind': 'kind', 'icon': 'icon',
    'tt': 'tt_id', 'tt-id': 'tt_id', 'tt_id': 'tt_id', 'extra': 'extra',
    'bar-label': 'bar_label', 'bar_label': 'bar_label',
    'noicon': 'noicon',
}


def _entry(key, parts):
    raw = glossary().get(key) or {}
    entry = dict(raw)
    positional = []
    for part in parts[1:]:
        part = part.strip()
        if not part:
            continue
        if '=' in part:
            name, value = part.split('=', 1)
            name = _NAMED.get(name.strip())
            if name and value.strip():
                entry[name] = value.strip()
                continue
        positional.append(part)
    if len(positional) > 0:
        entry['label'] = positional[0]
    if len(positional) > 1:
        entry['kind'] = positional[1]
    if len(positional) > 2:
        entry['icon'] = positional[2]
    return entry


def _status(key, parts, prefix, status_class):
    entry = _entry(key, parts)
    label = entry.get('label') or humanize(key)
    icon = entry.get('icon') or ('icons/status/%s.png' % key)
    return '<span class="%s"><img class="status-icon" src="%s" alt="">%s</span>' % (
        status_class, _esc(asset(icon, prefix), quote=True), _esc(label))


def _strip(rest, prefix):
    attrs = []
    for chunk in rest.split(';'):
        if '=' not in chunk:
            continue
        k, v = chunk.split('=', 1)
        k = k.strip()
        v = v.strip()
        if k == 'weapon':
            attrs.append(('data-weapon', v))
        elif k == 'unleashed':
            attrs.append(('data-unleashed', v))
        elif k == 'skills':
            attrs.append(('data-skills', '|'.join(x.strip() for x in v.split(','))))
        elif k in ('ids', 'skill-ids'):
            attrs.append(('data-skill-ids', v))
        elif k == 'class':
            attrs.append(('class', 'skill-strip ' + v))
        else:
            attrs.append(('data-' + k.replace('_', '-'), v))
    if not any(a[0] == 'class' for a in attrs):
        attrs.insert(0, ('class', 'skill-strip'))
    a = ' '.join('%s="%s"' % (k, _esc(v, quote=True)) for k, v in attrs)
    return '<span %s></span>' % a


def _tip(inner, prefix):
    rendered = render(inner.strip(), prefix)
    return '<div class="rotation-tip"><em>%s</em></div>' % rendered


def render(text, prefix=''):
    if not text:
        return text
    if '[[' in text and '[[tip:' in text:
        text = TIP_RE.sub(lambda m: _tip(m.group(1), prefix), text)
    if '{{' not in text:
        return text

    def replace(match):
        raw = match.group(1).strip()
        if not raw:
            return match.group(0)
        if raw.startswith('strip:'):
            return _strip(raw[6:], prefix)
        if raw in ('plus', '+'):
            return '<span class="plus">+</span>'
        parts = raw.split('|')
        head = parts[0].strip()
        prefix_kind = None
        prefix_arg = None
        if ':' in head:
            maybe, rest = head.split(':', 1)
            if maybe in ('plain', 'trait', 'icon', 'bar', 'cons', 'cc', 'cnd',
                         'text', 'skill', 'boon', 'item', 'sigil', 'effect'):
                prefix_kind = maybe
                prefix_arg = rest.strip()
                head = rest.strip()
        key = head

        # Text-only coloured span: {{text:skill|Label}} or {{text|Label|kind}}
        if prefix_kind == 'text':
            kind = prefix_arg if prefix_arg in KIND_CLASS else 'skill'
            label = parts[1].strip() if len(parts) > 1 and parts[1].strip() else humanize(key)
            return '<span class="%s">%s</span>' % (
                KIND_CLASS.get(kind, 't-' + kind), _esc(label))

        entry = _entry(key, parts)
        kind = entry.get('kind') or 'skill'
        if prefix_kind in KIND_CLASS:
            kind = prefix_kind
        label = entry.get('label') or humanize(key)
        icon = entry.get('icon')
        extra = entry.get('extra') or ''
        tt_id = entry.get('tt_id') or ''
        tt_attr = ' data-tt-id="%s"' % _esc(tt_id, quote=True) if tt_id else ''

        if prefix_kind == 'plain':
            if kind.startswith('status-'):
                return _status(key, parts, prefix, kind.split('-', 1)[1])
            kind_cls = KIND_CLASS.get(kind, 't-' + kind)
            return '<span class="%s">%s%s</span>' % (
                kind_cls, _img(icon, prefix, 'inline-icon', auto=not icon), _esc(label))

        if prefix_kind == 'cc':
            return _status(key, parts, prefix, 'cc')
        if prefix_kind == 'cnd':
            return _status(key, parts, prefix, 'cnd')

        if prefix_kind == 'trait':
            img = _img(icon, prefix, 'trait-big', auto=not icon)
            return ('<span class="tt trait-icon" data-tt="%s"%s>%s</span>'
                    % (_esc(key, quote=True), tt_attr, img))

        if prefix_kind in ('icon', 'bar'):
            img_cls = 'inline-icon' if prefix_kind == 'icon' else None
            if icon:
                img = '<img%s src="%s" alt="">' % (
                    (' class="%s"' % img_cls) if img_cls else '',
                    _esc(asset(icon, prefix), quote=True))
            else:
                img = '<img class="%s" src="%s" alt="">' % (
                    (img_cls + ' auto-icon') if img_cls else 'auto-icon', AUTO_GIF)
            aria = entry.get('bar_label') if prefix_kind == 'bar' else None
            aria = aria or label
            return ('<span class="tt rotation-icon-only" data-tt="%s" aria-label="%s"%s>%s</span>'
                    % (_esc(key, quote=True), _esc(aria, quote=True), tt_attr, img))

        if prefix_kind == 'cons':
            kind_cls = KIND_CLASS.get(kind, 't-item')
            short = entry.get('short') or label
            if icon:
                img = '<img src="%s" alt="">' % _esc(asset(icon, prefix), quote=True)
            else:
                img = '<img class="auto-icon" src="%s" alt="">' % AUTO_GIF
            return ('<span class="tt sb-cons-tip %s" data-tt="%s" data-label="%s" '
                    'aria-label="%s"%s>%s</span>'
                    % (kind_cls, _esc(key, quote=True), _esc(short, quote=True),
                       _esc(label, quote=True), tt_attr, img))

        if kind.startswith('status-'):
            return _status(key, parts, prefix, kind.split('-', 1)[1])

        if entry.get('noicon'):
            return '<span class="tt%s" data-tt="%s"%s>%s</span>' % (
                (' ' + extra) if extra else '',
                _esc(key, quote=True), tt_attr, _esc(label))

        kind_cls = KIND_CLASS.get(kind, 't-' + kind)
        img = _img(icon, prefix, 'inline-icon', auto=not icon)
        return ('<span class="tt%s" data-tt="%s"%s>%s<span class="%s">%s</span></span>'
                % ((' ' + extra) if extra else '',
                   _esc(key, quote=True), tt_attr, img, kind_cls, _esc(label)))

    return TOKEN_RE.sub(replace, text)
