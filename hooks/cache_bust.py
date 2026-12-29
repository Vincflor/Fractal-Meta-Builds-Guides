"""Append a content hash to local CSS/JS URLs so each deploy busts caches.

GitHub Pages serves assets with a short but visible max-age cache. Without a
version query a browser can keep using the previous extra.css or script after
a push. The hash is derived from the source files at build time.
"""
import hashlib
import os
import re

ASSET_RE = re.compile(r'(\b(?:href|src)=")([^"]+)(")')
VERSIONS = {}


def _asset_entries(config):
    entries = []
    for item in config.get('extra_css') or []:
        if isinstance(item, str):
            entries.append(item)
    for item in config.get('extra_javascript') or []:
        if isinstance(item, str):
            entries.append(item)
        elif isinstance(item, dict) and isinstance(item.get('path'), str):
            entries.append(item['path'])
    return entries


def on_config(config):
    VERSIONS.clear()
    docs_dir = config['docs_dir']
    for asset in _asset_entries(config):
        rel = asset.split('?', 1)[0].split('#', 1)[0].lstrip('/')
        full = os.path.join(docs_dir, rel.replace('/', os.sep))
        if not os.path.isfile(full):
            continue
        with open(full, 'rb') as handle:
            VERSIONS[rel] = hashlib.sha1(handle.read()).hexdigest()[:10]
    return config


def on_post_page(output, *, page, config):
    if not VERSIONS:
        return output

    def repl(match):
        url = match.group(2)
        if url.startswith(('http://', 'https://', '//', 'data:')):
            return match.group(0)
        base = url.split('?', 1)[0].split('#', 1)[0]
        for rel, digest in VERSIONS.items():
            if base == rel or base.endswith('/' + rel):
                return '%s%s?v=%s%s' % (match.group(1), base, digest, match.group(3))
        return match.group(0)

    return ASSET_RE.sub(repl, output)
