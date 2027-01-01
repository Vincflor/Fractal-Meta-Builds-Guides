"""Small Markdown renderers for snippets stored in build front matter / gear data."""
import re

import markdown as _markdown

try:
    from . import shorthands
except Exception:  # pragma: no cover - hooks are loaded as top-level modules
    import shorthands

EXTENSIONS = ['attr_list', 'md_in_html', 'nl2br']


def md_convert(text):
    if not text:
        return ''
    return _markdown.markdown(text, extensions=EXTENSIONS).strip()


def md_inline(text, prefix=''):
    """Render one short snippet (tooltip labels, list items, table cells)."""
    rendered = shorthands.render(text or '', prefix)
    out = md_convert(rendered)
    # Drop the single wrapping paragraph Markdown adds to inline text.
    if out.startswith('<p>') and out.endswith('</p>') and out.count('<p>') == 1:
        out = out[3:-4]
    return out


def md_block(text, prefix=''):
    """Render multi-line Markdown with the special ::directive:: lines.

    Special lines:
        ::note-label:: Text            -> <p class="note-label">Text</p>
        ::skill-line:: Text            -> <p class="skill-line">Text</p>
        ::food-row:: key1|key2         -> <div class="food-row">tooltip icons</div>
        ::sub-start  ... ::sub-end     -> the list inside gets class="note-sub"
    """
    text = shorthands.render(text or '', prefix)
    lines = text.split('\n')
    parts = []
    buf = []

    def flush():
        if buf:
            chunk = '\n'.join(buf).strip()
            if chunk:
                parts.append(md_convert(chunk))
            buf.clear()

    i = 0
    while i < len(lines):
        line = lines[i]
        stripped = line.strip()
        if stripped == '::sub-start':
            flush()
            i += 1
            sub = []
            while i < len(lines) and lines[i].strip() != '::sub-end':
                sub.append(lines[i])
                i += 1
            inside = md_convert(shorthands.render('\n'.join(sub), prefix))
            if '<ul>' in inside:
                inside = inside.replace('<ul>', '<ul class="note-sub">', 1)
            elif '<ol>' in inside:
                inside = inside.replace('<ol>', '<ol class="note-sub">', 1)
            parts.append(inside)
            i += 1
            continue
        m = re.match(r'^::(note-label|skill-line)::\s*(.*)$', stripped)
        if m:
            flush()
            inner = md_inline(m.group(2), prefix)
            parts.append('<p class="%s">%s</p>' % (m.group(1), inner))
            i += 1
            continue
        m = re.match(r'^::food-row::\s*(.*)$', stripped)
        if m:
            flush()
            keys = [k.strip() for k in m.group(1).replace(';', '|').split('|') if k.strip()]
            cells = []
            for idx, key in enumerate(keys):
                if idx:
                    cells.append('<span class="food-sep">|</span>')
                cells.append(shorthands.render('{{' + key + '}}', prefix))
            parts.append('<div class="food-row">%s</div>' % ''.join(cells))
            i += 1
            continue
        buf.append(line)
        i += 1
    flush()
    return '\n'.join(parts)
