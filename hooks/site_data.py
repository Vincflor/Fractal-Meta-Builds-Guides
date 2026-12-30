"""MkDocs hook: load CMS-editable site settings and sidebar menu from data/*.yml."""
import os

try:
    import yaml
except ImportError:  # pragma: no cover
    yaml = None


def _read_yaml(path):
    if yaml is None or not os.path.exists(path):
        return {}
    with open(path, encoding='utf-8') as fh:
        return yaml.safe_load(fh) or {}


def on_config(config):
    config_path = config.get('config_file_path') or 'mkdocs.yml'
    base = os.path.dirname(os.path.abspath(config_path))

    site_data = _read_yaml(os.path.join(base, 'data', 'site.yml'))
    menu_data = _read_yaml(os.path.join(base, 'data', 'menu.yml'))

    extra = config.setdefault('extra', {})
    if site_data:
        extra['site_settings'] = site_data
        if site_data.get('site_title'):
            config['site_name'] = site_data['site_title']
    if isinstance(menu_data.get('categories'), list):
        extra['build_menu'] = menu_data['categories']

    return config
