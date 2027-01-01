"""MkDocs hook: load CMS-editable site settings, sidebar menu and guides.

Menu order comes from data/menu.yml. Any build page in docs/builds that is not
listed in that file yet is appended automatically under "New builds" so a newly
created CMS page shows up immediately; the owner can then move it into a
category by editing the menu in the CMS. Markdown files in docs/guides are
listed automatically too.
"""
import os
import re

try:
    import yaml
except ImportError:  # pragma: no cover
    yaml = None

FRONT_MATTER = re.compile(r'^---\r?\n(.*?)\r?\n---\r?\n', re.S)


def _read_yaml(path):
    if yaml is None or not os.path.exists(path):
        return {}
    with open(path, encoding='utf-8') as fh:
        return yaml.safe_load(fh) or {}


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


def _stem(filename):
    return os.path.splitext(os.path.basename(filename))[0]


def _base_slug(meta, stem, names):
    base = meta.get('base_slug')
    if base:
        return str(base)
    if stem.endswith('-es') and (stem[:-3] + '.md') in names:
        return stem[:-3]
    return stem


def _auto_builds(config, base):
    """Append build pages missing from data/menu.yml."""
    docs_dir = config.get('docs_dir') or os.path.join(base, 'docs')
    if not os.path.isdir(docs_dir):
        docs_dir = os.path.join(base, 'docs')
    builds_dir = os.path.join(docs_dir, 'builds')
    if not os.path.isdir(builds_dir):
        return []
    names = [f for f in os.listdir(builds_dir) if f.endswith('.md')]
    pages = {}
    groups = {}
    for filename in sorted(names):
        path = os.path.join(builds_dir, filename)
        meta = _front_matter(path)
        stem = _stem(filename)
        base_slug = _base_slug(meta, stem, set(names))
        src = 'builds/' + filename
        pages[src] = {
            'meta': meta,
            'stem': stem,
            'base_slug': base_slug,
            'filename': filename,
        }
        groups.setdefault(base_slug, []).append(src)

    added = []
    for base_slug, srcs in groups.items():
        ordered = sorted(
            srcs,
            key=lambda s: (0 if pages[s]['stem'] == base_slug else 1, s))
        primary = pages[ordered[0]]['meta'] or {}
        # Also treat a language page as covered if the base page is in menu.
        icon = primary.get('menu_icon') or ''
        if not icon:
            candidate = 'icons/builds/%s.png' % base_slug
            if os.path.exists(os.path.join(docs_dir, candidate.replace('/', os.sep))):
                icon = candidate
        if not icon:
            icon = primary.get('header_icon') or primary.get('icon') or ''
        if icon and not icon.startswith(('icons/', 'assets/', 'http://', 'https://')):
            icon = 'icons/builds/%s.png' % base_slug
        subtitles = primary.get('menu_subtitles')
        if not isinstance(subtitles, list) or not subtitles:
            subtitles = [primary.get('subtitle')] if primary.get('subtitle') else []
        added.append({
            'name': primary.get('title') or base_slug.replace('-', ' ').title(),
            'icon': icon,
            'status': primary.get('menu_status') or 'up-to-date',
            'subtitles': [str(x) for x in subtitles if x],
            'url': 'builds/%s/' % base_slug,
            'pages': ordered,
            '_category': primary.get('menu_category') or 'New builds',
        })
    return added


def _merge_menu(categories, auto):
    categories = [dict(c) for c in categories if isinstance(c, dict)]
    used_pages = set()
    used_urls = set()
    for cat in categories:
        builds = cat.get('builds') or []
        cat['builds'] = builds
        for b in builds:
            if not isinstance(b, dict):
                continue
            for p in b.get('pages') or []:
                used_pages.add(str(p))
            if b.get('url'):
                used_urls.add(str(b['url']))
    for entry in auto:
        slug = entry['url'].strip('/').split('/')[-1]
        if any(p in used_pages for p in entry['pages']):
            continue
        if entry['url'] in used_urls:
            continue
        # If an existing menu entry links the base slug via url only, attach
        # the page list to it so its active state works.
        attached = False
        for cat in categories:
            for b in cat.get('builds') or []:
                if isinstance(b, dict) and str(b.get('url') or '') == entry['url']:
                    pages = b.setdefault('pages', [])
                    if not isinstance(pages, list):
                        pages = []
                        b['pages'] = pages
                    for p in entry['pages']:
                        if p not in pages:
                            pages.append(p)
                    attached = True
                    break
            if attached:
                break
        if attached:
            continue
        category = None
        for cat in categories:
            if cat.get('name') == entry['_category']:
                category = cat
                break
        if category is None:
            category = {'name': entry['_category'], 'open': True, 'builds': []}
            categories.append(category)
        category['builds'].append({k: v for k, v in entry.items() if not k.startswith('_')})
        used_urls.add(entry['url'])
        used_pages.update(entry['pages'])
    return categories


def _guides(config, base):
    docs_dir = config.get('docs_dir') or os.path.join(base, 'docs')
    guides_dir = os.path.join(docs_dir, 'guides')
    if not os.path.isdir(guides_dir):
        return [], []
    found = []
    for filename in sorted(os.listdir(guides_dir)):
        if not filename.endswith('.md') or filename.startswith('.'):
            continue
        path = os.path.join(guides_dir, filename)
        stem = _stem(filename)
        meta = _front_matter(path)
        if stem == 'index':
            title = meta.get('title') or 'Guides'
            url = 'guides/'
        else:
            title = meta.get('title') or stem.replace('-', ' ').title()
            url = 'guides/%s/' % stem
        found.append({
            'name': title,
            'url': url,
            'src': 'guides/' + filename,
            'summary': meta.get('summary') or meta.get('description') or '',
            'order': meta.get('order', 1000),
            'is_index': stem == 'index',
        })
    found.sort(key=lambda g: (0 if g['is_index'] else 1, g['order'], g['name'].lower()))
    menu = [{k: g[k] for k in ('name', 'url', 'src', 'summary')} for g in found]
    other = [g for g in found if not g['is_index']]
    return menu, other


def on_config(config):
    config_path = config.get('config_file_path') or 'mkdocs.yml'
    base = os.path.dirname(os.path.abspath(config_path))

    site_data = _read_yaml(os.path.join(base, 'data', 'site.yml'))
    menu_data = _read_yaml(os.path.join(base, 'data', 'menu.yml'))

    categories = menu_data.get('categories')
    if not isinstance(categories, list):
        categories = []
    auto = _auto_builds(config, base)
    categories = _merge_menu(categories, auto)
    guide_menu, guides = _guides(config, base)

    extra = config.setdefault('extra', {})
    if site_data:
        extra['site_settings'] = site_data
        if site_data.get('site_title'):
            config['site_name'] = site_data['site_title']
    extra['build_menu'] = categories
    extra['guide_menu'] = guide_menu
    extra['_guide_index'] = guides
    return config


def on_page_markdown(markdown, page, config, files):
    src = getattr(page.file, 'src_uri', '') or ''
    if src != 'guides/index.md':
        return markdown
    guides = (config.get('extra') or {}).get('_guide_index') or []
    if not guides:
        listing = '_No guides yet._'
    else:
        lines = []
        for g in guides:
            stem = g['src'].split('/', 1)[1][:-3]
            desc = ' — %s' % g['summary'] if g['summary'] else ''
            lines.append('- [%s](%s.md)%s' % (g['name'], stem, desc))
        listing = '\n'.join(lines)
    if '<!-- guide-list -->' in markdown:
        return markdown.replace('<!-- guide-list -->', listing)
    # Keep the list even if the marker is removed while editing in the CMS.
    return markdown.rstrip() + '\n\n' + listing
