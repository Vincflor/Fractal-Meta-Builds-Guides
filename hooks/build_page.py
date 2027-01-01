"""MkDocs hook: render structured build pages from front matter + markers.

Build Markdown files keep clean, editable Markdown in the body with block
markers such as [[overview]], [[gear]], [[build-layout]] and [[rotation]].
The structured fields live in YAML front matter (edited as a form in Sveltia),
and the inline {{key}} shorthand is expanded into the site's normal tooltip
markup. Public HTML classes, IDs and JavaScript contracts are unchanged.
"""
import html
import os
import re

try:
    from . import shorthands
    from . import snippets
except Exception:  # pragma: no cover - hooks are loaded as top-level modules
    import shorthands
    import snippets

MARKER_RE = re.compile(
    r'^[ \t]*\[\[(build-header|overview|gear|build-layout|side-cards|rotation|'
    r'gear-note:[A-Za-z0-9_-]+)\]\]\s*$', re.M)

WARN_ICON = ('<svg class="rotation-warning-icon" viewBox="0 0 24 24" aria-hidden="true">'
             '<path d="M12 2 1 22h22L12 2zm0 6.2c.6 0 1 .4 1 1v5.1a1 1 0 0 1-2 0V9.2'
             'c0-.6.4-1 1-1zm0 10.1a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4z" '
             'fill="currentColor"/></svg>')
CHECK_ICON = ('<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11"/>'
              '<path d="M6.5 12.5l3.5 3.5 7.5-7.5"/></svg>')

DEFAULT_BODY = """[[build-header]]

## Overview { .section-divider }

[[overview]]

## Equipment { .section-divider }

[[gear]]

## Build { .section-divider }

[[build-layout]]

## Gameplay { .section-divider }

[[side-cards]]

## Rotation { .section-divider }

[[rotation]]
"""


def _esc(value, quote=False):
    return html.escape(str(value if value is not None else ''), quote=quote)


def _num(value):
    try:
        return float(value)
    except (TypeError, ValueError):
        return 0.0


def _fmt(value):
    return ('%.3f' % value).rstrip('0').rstrip('.')


# --------------------------------------------------------------------------
# Header
# --------------------------------------------------------------------------
def render_header(meta, prefix, slug=''):
    title = meta.get('title') or ''
    header_icon = meta.get('header_icon') or meta.get('icon_file') or ''
    subtitle = meta.get('subtitle') or ''
    parts = ['<div class="build-header">']
    if header_icon:
        parts.append('<p><img alt="" class="build-icon" src="%s" /></p>'
                     % _esc(shorthands.asset(header_icon, prefix), quote=True))
    h1_attr = ' id="%s"' % _esc(slug, quote=True) if slug else ''
    parts.append('<h1%s>%s</h1>' % (h1_attr, _esc(title)))
    if subtitle:
        parts.append('<p class="build-sub">%s</p>' % _esc(subtitle))
    languages = meta.get('languages') or []
    if languages:
        label = meta.get('lang_label') or 'Language'
        opts = []
        for idx, lang in enumerate(languages):
            if not isinstance(lang, dict):
                continue
            current = lang.get('current')
            if current is None:
                current = idx == 0 and not any(isinstance(x, dict) and x.get('current') for x in languages)
            selected = ' selected' if current else ''
            opts.append('<option value="%s"%s>%s</option>' % (
                _esc(lang.get('url') or '', quote=True), selected, _esc(lang.get('label') or '')))
        parts.append('<div class="lang-select">\n  <label for="lang">%s</label>\n'
                     '  <select id="lang" onchange="window.location.href=this.value">\n'
                     '    %s\n  </select>\n</div>' % (_esc(label), '\n    '.join(opts)))
    parts.append('</div>')
    return '\n'.join(parts)


# --------------------------------------------------------------------------
# Overview (info card + radar + synergy note)
# --------------------------------------------------------------------------
def _overview_card_section(overview, prefix):
    labels = overview.get('labels') or {}
    rows = []
    updated = overview.get('updated')
    if updated:
        rows.append(
            '<div class="sb-row"><strong>%s</strong>\n'
            '      <div class="sb-up">\n        %s\n        <span>%s</span>\n'
            '      </div>\n    </div>'
            % (_esc(labels.get('updated') or 'Up-to-date'), CHECK_ICON,
               snippets.md_inline(updated, prefix)))
    used = overview.get('used_in') or []
    if used:
        items = ''.join('<li><span>%s</span></li>' % snippets.md_inline(str(x), prefix) for x in used)
        rows.append('<div class="sb-row"><strong>%s</strong>\n'
                    '      <ul class="sb-plain">%s</ul>\n    </div>'
                    % (_esc(labels.get('used_in') or 'Used in'), items))

    def icon_list(key, label_default, ul_class):
        entries = overview.get(key) or []
        if not entries:
            return
        lis = []
        for entry in entries:
            if isinstance(entry, dict):
                icon = entry.get('icon') or ''
                text = entry.get('text') or entry.get('label') or ''
            else:
                icon = ''
                text = str(entry)
            img = ''
            if icon:
                img = '<img class="sb-ic" src="%s" alt="">' % _esc(
                    shorthands.asset(icon, prefix), quote=True)
            lis.append('<li>%s<span>%s</span></li>' % (img, snippets.md_inline(text, prefix)))
        rows.append('<div class="sb-row"><strong>%s</strong>\n'
                    '      <ul class="%s">%s</ul>\n    </div>'
                    % (_esc(labels.get(key) or label_default), ul_class, ''.join(lis)))

    icon_list('boons', 'Boons', 'sb-boons')
    icon_list('conditions', 'Conditions', 'sb-conds')
    if not rows:
        return ''
    return '  <section>\n    ' + '\n    '.join(rows) + '\n  </section>'


RADAR_CX = 220.0
RADAR_CY = 162.0
RADAR_R = 108.0


def _radar_points(stats):
    cx, cy, r = RADAR_CX, RADAR_CY, RADAR_R
    out = []
    for i, st in enumerate(stats):
        angle = (-90 + i * 72) * 3.141592653589793 / 180.0
        outer = (cx + r * __import__('math').cos(angle), cy + r * __import__('math').sin(angle))
        value = max(0.0, min(5.0, _num(st.get('value'))))
        inner = (cx + r * value / 5.0 * __import__('math').cos(angle),
                 cy + r * value / 5.0 * __import__('math').sin(angle))
        out.append((angle, outer, inner, value))
    return out


def _radar_section(overview, prefix):
    radar = overview.get('radar') or {}
    stats = radar.get('stats') or []
    if not stats:
        return ''
    if len(stats) < 5:
        stats = list(stats) + [{'name': '', 'value': 0, 'description': ''}] * (5 - len(stats))
    stats = stats[:5]
    cx, cy, r = RADAR_CX, RADAR_CY, RADAR_R
    import math
    def pt(angle, radius):
        return (cx + radius * math.cos(angle), cy + radius * math.sin(angle))

    grids = []
    for ring in (r / 5.0 * i for i in range(1, 6)):
        pts = []
        for i in range(5):
            angle = (-90 + i * 72) * math.pi / 180.0
            x, y = pt(angle, ring)
            pts.append('%s,%s' % (_fmt(x), _fmt(y)))
        grids.append('<polygon class="grid" points="%s"/>' % ' '.join(pts))

    data = _radar_points(stats)
    shape_pts = ' '.join('%s,%s' % (_fmt(p[2][0]), _fmt(p[2][1])) for p in data)

    label_pos = [
        (cx, data[0][1][1] - 18.0, 'middle'),
        (data[1][1][0] + 20.923, data[1][1][1] - 2.799, 'start'),
        (data[2][1][0] + 12.931, data[2][1][1] + 21.799, 'start'),
        (data[3][1][0] - 12.931, data[3][1][1] + 21.799, 'end'),
        (data[4][1][0] - 20.923, data[4][1][1] - 2.799, 'end'),
    ]

    def label_svg(name, value_txt, lx, ly, anchor):
        """Build a radar label, wrapping long names so they stay in the card."""
        words = name.split()
        if len(name) > 14 and len(words) > 1:
            best = None
            for cut in range(1, len(words)):
                a = ' '.join(words[:cut])
                b = ' '.join(words[cut:])
                score = max(len(a), len(b))
                if best is None or score < best[0]:
                    best = (score, a, b)
            _, first, second = best
            return (
                '<text x="%s" y="%s" text-anchor="%s">%s'
                '<tspan x="%s" dy="18">%s <tspan class="sb-radar-val">%s</tspan></tspan></text>'
                % (_fmt(lx), _fmt(ly - 8), anchor, _esc(first),
                   _fmt(lx), _esc(second), _esc(value_txt)))
        return (
            '<text x="%s" y="%s" text-anchor="%s">%s <tspan class="sb-radar-val">%s</tspan></text>'
            % (_fmt(lx), _fmt(ly), anchor, _esc(name), _esc(value_txt)))

    stat_svg = []
    for i, st in enumerate(stats):
        angle, outer, inner, value = data[i]
        name = st.get('name') or ''
        value_txt = st.get('value')
        if isinstance(value_txt, float) and value_txt.is_integer():
            value_txt = int(value_txt)
        desc = st.get('description') or ''
        lx, ly, anchor = label_pos[i]
        label_html = label_svg(name, value_txt, lx, ly, anchor)
        stat_svg.append(
            '      <g class="stat" tabindex="0" role="button" aria-label="%s %s" '
            'data-name="%s" data-value="%s" data-desc="%s">\n'
            '        <line class="axis" x1="%s" y1="%s" x2="%s" y2="%s"/>\n'
            '        <circle class="ring" r="5" cx="%s" cy="%s"/>\n'
            '        <circle class="dot" r="4" cx="%s" cy="%s"/>\n'
            '        %s\n'
            '      </g>' % (
                _esc(name, True), _esc(value_txt, True), _esc(name, True),
                _esc(value_txt, True), _esc(desc, True),
                _fmt(cx), _fmt(cy), _fmt(outer[0]), _fmt(outer[1]),
                _fmt(inner[0]), _fmt(inner[1]),
                _fmt(inner[0]), _fmt(inner[1]), label_html))

    fades = []
    for j in range(2):
        fades.append(
            '        <linearGradient id="fade%d" gradientUnits="userSpaceOnUse" style="display: none;">\n'
            '          <stop offset="0" stop-color="#b5dd98" stop-opacity="1"/>\n'
            '          <stop offset="0.4" stop-color="#b5dd98" stop-opacity="0.8"/>\n'
            '          <stop offset="1" stop-color="#b5dd98" stop-opacity="0"/>\n'
            '        </linearGradient>' % j)
    note = overview.get('note')
    note_html = ''
    if note:
        note_html = '\n    <p>%s</p>' % snippets.md_inline(note, prefix)
    return (
        '  <section class="sb-stats">\n'
        '    <div class="sb-radar">\n'
        '    <svg id="chart" viewBox="0 0 440 300">\n'
        '      %s\n'
        '      <polygon id="shape" points="%s"/>\n'
        '      <defs>\n%s\n      </defs>\n'
        '      <line class="links" stroke="url(#fade0)" style="display: none;"/>\n'
        '      <line class="links" stroke="url(#fade1)" style="display: none;"/>\n'
        '%s\n'
        '    </svg>\n'
        '      <div id="info" class="sb-radar-info" aria-live="polite"></div>\n'
        '    </div>%s\n'
        '  </section>'
        % ('\n      '.join(grids), shape_pts, '\n'.join(fades), '\n'.join(stat_svg), note_html))


def render_overview(meta, prefix):
    overview = meta.get('overview') or {}
    card = _overview_card_section(overview, prefix)
    radar = _radar_section(overview, prefix)
    if not card and not radar:
        return ''
    return '<div class="sb">\n%s%s\n</div>' % (
        (card + '\n') if card else '', radar)


# --------------------------------------------------------------------------
# Build layout
# --------------------------------------------------------------------------
def _route_section_html(sec, prefix, mini_label):
    key = sec.get('key') or ''
    title = sec.get('title') or ''
    parts = ['<section class="sb-box-sec sb-%s">' % _esc(key)]
    parts.append('<div class="sb-sec-title">%s</div>' % _esc(title))
    parts.append('<div class="sb-track">')
    parts.append('<div class="sb-tl" aria-hidden="true">')
    parts.append('<span class="sb-line"></span>')
    for ev in sec.get('mini_events') or []:
        if isinstance(ev, dict):
            left = ev.get('left', 0)
            delay = ev.get('delay') or '0s'
        else:
            left, delay = ev, '0s'
        parts.append('<span class="sb-mini" style="left:%s%%"><span class="sb-mini-ic" '
                     'style="--glow-delay:%s"><i></i></span><em>%s</em></span>'
                     % (_fmt(_num(left)), _esc(delay, True), _esc(mini_label)))
    parts.append('</div>')
    parts.append('<div class="sb-bosses">')
    bosses = sec.get('bosses') or []
    for boss in bosses:
        parts.append('<article class="sb-boss">')
        parts.append('<span class="sb-hex-wrap" style="--glow-delay:%s"><span class="sb-hex">'
                     '<img src="%s" alt=""></span></span>'
                     % (_esc(boss.get('delay') or '0s', True),
                        _esc(shorthands.asset(boss.get('icon') or '', prefix), quote=True)))
        parts.append('<div class="sb-boss-name">%s</div>' % _esc(boss.get('name') or ''))
        cons = boss.get('consumables') or []
        parts.append('<ul class="sb-cons">')
        for ci, item in enumerate(cons):
            if isinstance(item, dict):
                ckey = item.get('key') or ''
                overrides = item
            else:
                ckey = str(item)
                overrides = {}
            token = '{{cons:%s%s}}' % (ckey, _token_overrides(overrides, ('label', 'short', 'icon', 'kind', 'tt')))
            full = ''
            if ci == len(cons) - 1 and len(cons) >= 4 and (ckey.startswith('relic-') or len(cons) == 5):
                full = ' class="sb-row-full"'
            parts.append('<li%s>%s</li>' % (full, shorthands.render(token, prefix)))
        parts.append('</ul>')
        parts.append('<div class="sb-bar">')
        for skill in boss.get('bars') or boss.get('skills') or []:
            if isinstance(skill, dict):
                skey = skill.get('key') or ''
                overrides = skill
            else:
                skey = str(skill)
                overrides = {}
            token = '{{bar:%s%s}}' % (skey, _token_overrides(overrides, ('label', 'short', 'icon', 'kind', 'tt', 'bar_label')))
            parts.append('<span class="sb-slot">%s</span>' % shorthands.render(token, prefix))
        parts.append('</div>')
        parts.append('</article>')
    parts.append('</div>')
    parts.append('</div>')
    parts.append('</section>')
    return ''.join(parts)


def _token_overrides(item, fields):
    out = ''
    for field in fields:
        val = item.get(field)
        if val:
            name = 'bar-label' if field == 'bar_label' else ('tt' if field == 'tt' else field)
            out += '|%s=%s' % (name, val)
    return out


def render_build_layout(meta, prefix, slug):
    build = meta.get('build') or {}
    if not build:
        return ''
    layout = build.get('layout') or ('split' if (build.get('options') or build.get('route')) else 'single')
    single = ' bld-layout-single' if layout == 'single' else ''
    out = ['<div class="bld-layout%s">' % single]
    out.append('<div class="bld-left">')

    options = build.get('options') or []
    template = build.get('template_button') or {}
    show_template = template.get('show', True) if isinstance(template, dict) else True
    template_label = (template.get('label') if isinstance(template, dict) else None) or 'Build Template'
    if options or show_template:
        out.append('<div class="bld-toolbar">')
        if options:
            out.append('<div class="bld-options">')
            for idx, opt in enumerate(options):
                oid = opt.get('id') or ('bo%d' % (idx + 1))
                checked = ' checked' if idx == 0 else ''
                out.append('<input type="radio" name="build-option" id="%s"%s>' % (_esc(oid, True), checked))
            aria = build.get('options_aria') or 'Build options'
            out.append('<div class="bld-tablist" role="group" aria-label="%s">' % _esc(aria, True))
            for idx, opt in enumerate(options):
                oid = opt.get('id') or ('bo%d' % (idx + 1))
                small = (' <small>%s</small>' % _esc(opt.get('small'))) if opt.get('small') else ''
                out.append('<label for="%s">%s%s</label>' % (_esc(oid, True), _esc(opt.get('label') or ''), small))
            out.append('</div>')
            out.append('</div>')
        if show_template:
            attrs = ' data-copy-build'
            if isinstance(template, dict):
                if template.get('copied_label'):
                    attrs += ' data-copied-label="%s"' % _esc(template['copied_label'], True)
                if template.get('failed_label'):
                    attrs += ' data-failed-label="%s"' % _esc(template['failed_label'], True)
            out.append(
                '<button type="button" class="bld-template-btn"%s>'
                '<span class="bld-template-code" aria-hidden="true">&lt;/&gt;</span> '
                '<span class="bld-template-label" aria-live="polite">%s</span></button>'
                % (attrs, _esc(template_label)))
        out.append('</div>')

    if build.get('skills_note'):
        out.append('<div class="bld-note bld-merged">\n'
                   '<div class="bld-slot bld-slot-skills"></div>\n'
                   '<div class="note-body">\n%s\n</div>\n</div>'
                   % snippets.md_block(build.get('skills_note'), prefix))
    if build.get('pets_note'):
        out.append('<div class="bld-note bld-merged">\n'
                   '<div class="bld-slot bld-slot-pets"></div>\n'
                   '<div class="note-body">\n%s\n</div>\n</div>'
                   % snippets.md_block(build.get('pets_note'), prefix))
    if build.get('copy_build'):
        loading = build.get('loading_label') or 'Loading build…'
        out.append('<div class="bld-auto" data-build="%s">%s</div>'
                   % (_esc(build.get('copy_build'), True), _esc(loading)))

    trait_opts = build.get('trait_options') or {}
    entries = trait_opts.get('entries') or []
    if entries:
        out.append('<div class="bld-note">')
        out.append('<div class="note-title">%s</div>' % _esc(trait_opts.get('title') or 'Situational Trait Options'))
        out.append('<div class="note-body">')
        for ent in entries:
            if isinstance(ent, dict):
                tkey = ent.get('key') or ''
                ticon = ent.get('icon') or ''
                ttext = ent.get('text') or ''
            else:
                tkey, ticon, ttext = '', '', str(ent)
            if ticon and not tkey:
                icon_html = '<span class="tt trait-icon"><img class="trait-big" src="%s" alt=""></span>' % _esc(
                    shorthands.asset(ticon, prefix), quote=True)
            elif tkey:
                if ticon:
                    entry = shorthands.glossary().get(tkey) or {}
                    # allow a custom icon through a tiny glossary override token
                    icon_html = '<span class="tt trait-icon" data-tt="%s" aria-label="%s"><img class="trait-big" src="%s" alt=""></span>' % (
                        _esc(tkey, True), _esc(ent.get('label') or shorthands.humanize(tkey), True),
                        _esc(shorthands.asset(ticon, prefix), quote=True))
                else:
                    icon_html = shorthands.render('{{trait:%s}}' % tkey, prefix)
            else:
                icon_html = ''
            out.append('<div class="trait-row">\n%s\n<div class="trait-text">%s</div>\n</div>'
                       % (icon_html, snippets.md_inline(ttext, prefix)))
        out.append('</div>')
        out.append('</div>')

    defiance = build.get('defiance') or {}
    rows = defiance.get('rows') or []
    if rows:
        cols = defiance.get('columns') or ['Skill', 'Defiance Damage']
        out.append('<div class="bld-defiance">')
        out.append('<div class="bld-def-title">%s</div>' % _esc(defiance.get('title') or 'Defiance Bar Damage'))
        out.append('<table class="bld-def-table">')
        out.append('<tr><th>%s</th><th>%s</th></tr>' % (_esc(cols[0] if len(cols) > 0 else ''),
                                                       _esc(cols[1] if len(cols) > 1 else '')))
        for row in rows:
            out.append('<tr><td>%s</td><td>%s</td></tr>' % (
                snippets.md_inline(row.get('skill') or '', prefix),
                snippets.md_inline(row.get('damage') or '', prefix)))
        out.append('</table>')
        out.append('</div>')

    out.append('</div>')  # bld-left

    route = build.get('route') or {}
    anchor = build.get('side_note_anchor') or ''
    sections = route.get('sections') or []
    route_html = ''
    if route and sections:
        mini_label = route.get('mini_label') or 'Mini-event'
        route_html = ['<div class="sb-box-wrap">',
                      '<div class="sb-box" aria-label="%s">' % _esc(route.get('aria') or route.get('title') or 'Fractal set-up reference', True),
                      '<div class="sb-box-title">%s</div>' % _esc(route.get('title') or 'Fractal Set-up Reference')]
        arrow = route.get('arrow_icon')
        if arrow:
            route_html.append('<img class="sb-chev" src="%s" alt="" aria-hidden="true">'
                              % _esc(shorthands.asset(arrow, prefix), quote=True))
        for sec in sections:
            route_html.append(_route_section_html(sec, prefix, mini_label))
        route_html.append('</div></div>')
        route_html = ''.join(route_html)
    if anchor or route_html:
        out.append('<div class="bld-right">')
        if anchor:
            out.append('<!-- gear-note: %s %s -->' % (slug, anchor))
        if route_html:
            out.append(route_html)
        out.append('</div>')
    out.append('</div>')
    return '\n'.join(out)


# --------------------------------------------------------------------------
# Side cards
# --------------------------------------------------------------------------
def render_side_cards(meta, prefix):
    cards = meta.get('side_cards') or []
    if not cards:
        return ''
    single = ' gp-layout-single' if len(cards) == 1 else ''
    out = ['<div class="gp-layout%s">' % single]
    for card in cards:
        if not isinstance(card, dict):
            continue
        out.append('<div class="gp-side">')
        out.append('<div class="gp-side-title">%s</div>' % _esc(card.get('title') or ''))
        if card.get('description'):
            out.append('<div class="gp-side-desc">%s</div>' % snippets.md_inline(card.get('description'), prefix))
        items = card.get('items') or []
        if items:
            out.append('<ul class="gp-side-list">')
            for item in items:
                out.append('<li>%s</li>' % snippets.md_inline(str(item), prefix))
            out.append('</ul>')
        out.append('</div>')
    out.append('</div>')
    return '\n'.join(out)


# --------------------------------------------------------------------------
# Rotation
# --------------------------------------------------------------------------
def _steps_html(steps, prefix, start=None, cls=None, tag='ol'):
    attrs = ''
    if cls:
        attrs += ' class="%s"' % cls
    if start is not None:
        try:
            attrs += ' start="%d"' % int(start)
        except (TypeError, ValueError):
            pass
    lis = ''.join('<li>%s</li>' % snippets.md_inline(str(step), prefix) for step in steps or [])
    return '<%s%s>%s</%s>' % (tag, attrs, lis, tag)


def _warning_html(text, prefix, extra_cls='', icon=True):
    cls = 'rotation-warning' + ((' ' + extra_cls) if extra_cls else '')
    parts = ['<div class="%s">' % cls]
    if icon:
        parts.append(WARN_ICON)
    parts.append(snippets.md_block(text, prefix))
    parts.append('</div>')
    return '\n'.join(parts)


def _precast_blocks(blocks, prefix):
    out = []
    for block in blocks or []:
        if not isinstance(block, dict):
            continue
        btype = block.get('type')
        if btype == 'steps':
            out.append(_steps_html(block.get('items') or [], prefix, block.get('start')))
        elif btype == 'tip':
            out.append('<p class="rotation-tip">%s</p>'
                       % snippets.md_inline(block.get('text') or '', prefix))
        elif btype == 'para':
            out.append(snippets.md_block(block.get('text') or '', prefix))
        elif btype == 'video':
            title = block.get('title') or ''
            out.append('<div class="rotation-video">\n'
                       '<iframe src="%s" title="%s" loading="lazy" '
                       'referrerpolicy="strict-origin-when-cross-origin" '
                       'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" '
                       'allowfullscreen></iframe>\n</div>'
                       % (_esc(block.get('url') or '', True), _esc(title, True)))
        elif block.get('text'):
            out.append(snippets.md_block(block.get('text'), prefix))
    return out


def _precast_preset(preset, prefix):
    key = preset.get('key') or ''
    out = ['<div class="rotation-preset-panel rotation-preset-%s">' % _esc(key, True)]
    if preset.get('note'):
        out.append(_warning_html(preset.get('note'), prefix, 'rotation-note'))
    out.extend(_precast_blocks(preset.get('blocks') or [], prefix))
    if preset.get('video_url'):
        title = preset.get('video_title') or ((preset.get('label') or key) + ' video')
        out.append('<div class="rotation-video">\n'
                   '<iframe src="%s" title="%s" loading="lazy" '
                   'referrerpolicy="strict-origin-when-cross-origin" '
                   'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" '
                   'allowfullscreen></iframe>\n</div>'
                   % (_esc(preset.get('video_url'), True), _esc(title, True)))
    out.append('</div>')
    return '\n'.join(out)


def _precast_html(precast, prefix):
    if isinstance(precast, list):
        pre = {'presets': precast}
    elif isinstance(precast, dict):
        pre = precast
    else:
        return ''
    out = ['<div class="rotation-panel">',
           '<div class="rotation-panel-title">%s</div>' % _esc(pre.get('title') or 'Pre-casting'),
           '<div class="rotation-panel-body">']
    presets = pre.get('presets')
    if presets:
        out.append('<div class="rotation-presets">')
        any_current = any(isinstance(p, dict) and p.get('current') for p in presets)
        for idx, preset in enumerate(presets):
            if not isinstance(preset, dict):
                continue
            key = preset.get('key') or ('preset%d' % (idx + 1))
            checked = ' checked' if (preset.get('current') or (not any_current and idx == 0)) else ''
            out.append('<input class="rotation-preset-input" type="radio" id="rotation-%s" name="rotation-preset"%s>'
                       % (_esc(key, True), checked))
        out.append('<div class="rotation-preset-tabs" role="group" aria-label="%s">'
                   % _esc(pre.get('aria') or 'Pre-casting setup', True))
        for idx, preset in enumerate(presets):
            if not isinstance(preset, dict):
                continue
            key = preset.get('key') or ('preset%d' % (idx + 1))
            out.append('<label for="rotation-%s">%s</label>'
                       % (_esc(key, True), _esc(preset.get('label') or key)))
        out.append('</div>')
        out.append('<div class="rotation-preset-content">')
        for preset in presets:
            if isinstance(preset, dict):
                out.append(_precast_preset(preset, prefix))
        out.append('</div>')
        out.append('</div>')
    else:
        if pre.get('note'):
            out.append(_warning_html(pre.get('note'), prefix, 'rotation-note'))
        out.extend(_precast_blocks(pre.get('blocks') or [], prefix))
    out.append('</div>')
    out.append('</div>')
    return '\n'.join(out)


def render_rotation(meta, prefix):
    rot = meta.get('rotation') or {}
    if not rot:
        return ''
    out = []
    if rot.get('warning'):
        out.append(_warning_html(rot.get('warning'), prefix))

    loadouts = rot.get('loadouts') or []
    out.append('<div class="rotation-layout">')
    out.append('<div class="rotation-opener">')
    if loadouts:
        any_current = any(isinstance(lo, dict) and lo.get('current') for lo in loadouts)
        out.append('<div class="rotation-relic-select">')
        for idx, lo in enumerate(loadouts):
            if not isinstance(lo, dict):
                continue
            key = lo.get('key') or ('relic%d' % (idx + 1))
            checked = ' checked' if (lo.get('current') or (not any_current and idx == 0)) else ''
            out.append('<input class="rotation-relic-input" type="radio" id="rotation-relic-%s" name="rotation-relic"%s>'
                       % (_esc(key, True), checked))
        tabs_cls = 'rotation-relic-tabs' + (' rotation-relic-tabs-single' if len(loadouts) == 1 else '')
        out.append('<div class="%s" role="group" aria-label="%s">'
                   % (tabs_cls, _esc(rot.get('loadout_aria') or 'Burst relic loadout', True)))
        for idx, lo in enumerate(loadouts):
            if not isinstance(lo, dict):
                continue
            key = lo.get('key') or ('relic%d' % (idx + 1))
            out.append('<label for="rotation-relic-%s">%s</label>'
                       % (_esc(key, True), _esc(lo.get('label') or key)))
        out.append('</div>')
        out.append('<div class="rotation-relic-bars">')
        for idx, lo in enumerate(loadouts):
            if not isinstance(lo, dict):
                continue
            key = lo.get('key') or ('relic%d' % (idx + 1))
            out.append('<div class="rotation-relic-bar rotation-relic-%s-skills"></div>' % _esc(key, True))
        out.append('</div>')
        out.append('</div>')
    if rot.get('burst_note'):
        out.append(_warning_html(rot.get('burst_note'), prefix,
                                 'rotation-note rotation-burst-note',
                                 icon=rot.get('burst_note_icon', True)))
    for idx, lo in enumerate(loadouts):
        if not isinstance(lo, dict):
            continue
        key = lo.get('key') or ('relic%d' % (idx + 1))
        out.append('<div class="rotation-relic-rotations rotation-%s-rotation">' % _esc(key, True))
        for sec in lo.get('sections') or []:
            out.append('<h3>%s</h3>' % _esc(sec.get('title') or ''))
            out.append(_steps_html(sec.get('steps') or [], prefix))
            loops = sec.get('loops') or []
            if loops:
                out.append('<div class="rotation-loops">')
                for loop in loops:
                    out.append('<div class="rotation-loop">')
                    out.append('<h3>%s</h3>' % _esc(loop.get('title') or ''))
                    out.append(_steps_html(loop.get('steps') or [], prefix, 1))
                    if loop.get('final_step'):
                        final_start = len(loop.get('steps') or []) + 1
                        out.append(_steps_html([loop.get('final_step')], prefix, final_start,
                                               'rotation-burst-final'))
                    out.append('</div>')
                out.append('</div>')
        out.append('</div>')
    out.append('</div>')  # rotation-opener

    precast = rot.get('precasting')
    if precast:
        out.append(_precast_html(precast, prefix))
    out.append('</div>')  # rotation-layout
    return '\n'.join(out)


# --------------------------------------------------------------------------
# Hook entry points
# --------------------------------------------------------------------------
def _slug(page):
    stem = os.path.splitext(page.file.name)[0]
    meta = page.meta or {}
    base = meta.get('base_slug')
    if base:
        return str(base)
    if stem.endswith('-es'):
        return stem[:-3]
    return stem


def on_page_markdown(markdown, page, config, files):
    meta = page.meta or {}
    src_uri = (getattr(page.file, 'src_uri', '') or '').replace('\\', '/')
    is_build = meta.get('layout') == 'build' or src_uri.startswith('builds/')
    if not is_build and '[[' not in markdown:
        # Still expand shorthand in guides/other pages that opt in.
        if '{{' not in markdown:
            return markdown
        prefix = '../' * (page.file.src_path.replace('\\', '/').count('/') + 1)
        return shorthands.render(markdown, prefix)

    prefix = '../' * (page.file.src_path.replace('\\', '/').count('/') + 1)
    slug = _slug(page)
    if is_build and not markdown.strip():
        markdown = DEFAULT_BODY

    def replace(match):
        kind = match.group(1)
        if kind == 'build-header':
            return render_header(meta, prefix, slug)
        if kind == 'overview':
            return render_overview(meta, prefix)
        if kind == 'gear':
            return '<!-- gear: %s -->' % slug
        if kind == 'build-layout':
            return render_build_layout(meta, prefix, slug)
        if kind == 'side-cards':
            return render_side_cards(meta, prefix)
        if kind == 'rotation':
            return render_rotation(meta, prefix)
        if kind.startswith('gear-note:'):
            return '<!-- gear-note: %s %s -->' % (slug, kind.split(':', 1)[1])
        return match.group(0)

    markdown = MARKER_RE.sub(replace, markdown)
    markdown = shorthands.render(markdown, prefix)
    if is_build:
        lines = []
        for line in markdown.split('\n'):
            if line.startswith('## ') and '{' not in line:
                line = line + ' { .section-divider }'
            lines.append(line)
        markdown = '\n'.join(lines)
    return markdown


def on_post_page(output, *, page, config):
    """Make Sveltia's absolute /Fractal-Meta-Builds-Guides/ media URLs relative."""
    url = getattr(page, 'url', '') or ''
    if url.endswith('index.html'):
        url = url[:-len('index.html')]
    depth = url.count('/')
    if depth == 0 and url and not url.endswith('/'):
        depth = 0
    rel = '../' * depth

    def repl(match):
        attr = match.group(1)
        return attr + rel

    output = re.sub(r'((?:src|href|poster)=")(?:https?://[^"/]+)?/Fractal-Meta-Builds-Guides/',
                    repl, output)
    output = re.sub(r'((?:src|href|poster)=")/(assets/)', lambda m: m.group(1) + rel + m.group(2), output)
    body_class = (page.meta or {}).get('body_class')
    if body_class:
        def body_repl(match):
            attrs = match.group(1)
            if re.search(r'\bclass="', attrs):
                attrs = re.sub(
                    r'\bclass="([^"]*)"',
                    lambda cm: 'class="%s %s"' % (cm.group(1), body_class),
                    attrs, count=1)
            else:
                attrs = ' class="%s"' % body_class + attrs
            return '<body%s>' % attrs
        output = re.sub(r'<body\b([^>]*)>', body_repl, output, count=1, flags=re.IGNORECASE)
    return output
