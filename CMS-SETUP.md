# Sveltia CMS Admin — Setup & User Guide

The admin lives at:

**https://vincflor.github.io/Fractal-Meta-Builds-Guides/admin/**

Source files:

- `docs/admin/index.html` — loads Sveltia CMS from unpkg.
- `docs/admin/config.yml` — CMS collections and fields.
- `docs/builds/*.md` — build pages (structured front matter + Markdown body).
- `docs/guides/*.md` — guide pages.
- `data/menu.yml` — sidebar menu order and labels.
- `data/site.yml` — sidebar/site text labels.
- `docs/assets/uploads/` — images uploaded through the CMS Media tab.

No passwords, tokens, OAuth secrets, or GitHub credentials are stored in this repository or in the browser. The GitHub login happens through a Cloudflare Worker; secrets live only in Cloudflare's dashboard.

---

## 1. One-time hosting/login setup

### GitHub login (free Cloudflare Worker) — already configured in this repo

`docs/admin/config.yml` points at the deployed Worker:

`https://sveltia-cms-auth.jalaha1357912-b62.workers.dev`

The GitHub sign-in uses the private GitHub App **Fractal Meta Builds CMS** (`fractal-meta-builds-cms`), whose callback URL is `https://sveltia-cms-auth.jalaha1357912-b62.workers.dev/callback`. It has **Contents: read/write** and **Pull requests: read/write** permissions so publishing and draft PRs work. The App is currently installed on the `Vincflor` account; you can restrict it further in the App's GitHub settings via **Only select repositories → Fractal-Meta-Builds-Guides** if you prefer.

The Cloudflare Worker stores these **Settings → Runtime variables and secrets** (never put them in this repo):

- `GITHUB_CLIENT_ID` — public Client ID from the GitHub App
- `GITHUB_CLIENT_SECRET` — secret value, marked as **Secret** in Cloudflare
- `ALLOWED_DOMAINS` — `vincflor.github.io` (anti-abuse/security: only pages on this hostname can receive a token)

If you ever rebuild the login Worker from scratch:

1. Sign in to Cloudflare and run `npx wrangler login`.
2. Clone `https://github.com/sveltia/sveltia-cms-auth`, then run `wrangler deploy` from that folder.
3. Create/register a GitHub App with callback URL `https://<YOUR-WORKER-URL>/callback` and permissions **Contents: read/write** and **Pull requests: read/write** (needed for drafts).
4. Install the app on `Vincflor/Fractal-Meta-Builds-Guides`.
5. Add the three Cloudflare variables above, save/deploy.
6. Put the Worker URL in `backend.base_url` in `docs/admin/config.yml`.

If **Sign In with GitHub** shows a Cloudflare error (for example `error code: 1042`), the Worker is missing or not routed at the configured `base_url`; the Worker URL above must return a redirect to GitHub for `/auth?provider=github&site_id=vincflor.github.io`.

**Who can log in/save:** only GitHub accounts with write access to `Vincflor/Fractal-Meta-Builds-Guides`. With only your account as owner/collaborator, that means only you. Do not add collaborators to the repo if you want to keep the admin single-user. The repo is public, so its published content is public either way.

### Full-page draft previews (free Cloudflare Pages, optional but recommended)

Production stays on GitHub Pages. Cloudflare Pages is free and gives each draft PR a real full-site preview URL:

1. Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
2. Pick `Vincflor/Fractal-Meta-Builds-Guides`.
3. Build settings:
   - **Production branch:** `main`
   - **Build command:** `pip install -r requirements.txt && mkdocs build`
   - **Build output directory:** `site`
4. Save. When Sveltia opens a draft PR, Cloudflare Pages posts a preview link on the PR; open that link to see the rebuilt draft site. The Admin **Preview** opens the currently published GitHub Pages page, so it shows the actual live page and does not include unmerged draft changes.
5. Cost: Cloudflare Pages free tier; GitHub Pages remains the live site. No paid service is required.

---

## 2. Logging in and the editing workflow

1. Open **https://vincflor.github.io/Fractal-Meta-Builds-Guides/admin/**.
2. Click **Sign In with GitHub** and authorize your account.
3. Pick **Builds**, **Guides**, **Site Pages**, or **Menu & Site Settings** in the left panel.

### Draft → review → publish

`publish_mode: editorial_workflow` is enabled. Clicking **Save** creates/updates a draft on a GitHub pull request instead of changing the live site immediately.

1. Edit a build/guide, click **Save**.
2. The entry status is **Draft**. Use **In review / Ready** as your own checklist if you like.
3. Use **Preview** to inspect the currently published page. To test draft changes, open the Cloudflare Pages preview link on the draft PR.
4. Click **Publish** in Sveltia (or merge the PR on GitHub). Publishing merges to `main`; GitHub Pages redeploys automatically in about a minute.
5. While a draft is open, the live site keeps showing the old published version.

### Undo a published change / restore a deleted item

Everything is in git history:

- **Undo a recent change:** GitHub → **Commits** → open the change/merged PR → **Revert**. Commit/merge the revert; Pages redeploys.
- **Restore a deleted build/guide:** GitHub → **Commits** → find the deleting commit → revert it, **or** use the file at an older commit (GitHub's **History** button on the file/folder).
- **Full pre-CMS backup:** annotated git tag `pre-cms-backup-2026-12-30` and offline copy `D:\Fractal-Meta-Builds-Guides-backup-2026-12-30\`. Restore any single file with:
  ```bash
  git checkout pre-cms-backup-2026-12-30 -- docs/builds/power-soulbeast.md
  ```
  (only use that command if you deliberately want the old pre-CMS version of a file).

Deleted drafts that were never published are simply closed/discarded on GitHub.

---

## 3. Editing an existing build (use Power Soulbeast as the model)

**Builds → Power Soulbeast** opens the full structured form. The power of the editor is that you edit labelled fields, not HTML:

- **Header & navigation fields:** Title, Page Theme Icon, Header Icon Image, Subtitle, Body CSS Class, Language Selector Label, Language Links, Base Page Slug, Menu Icon/Status/Subtitles/Category.
- **Gear & Equipment:** artwork, buffs, stat summary, gear tabs. Each tab has columns → blocks → items (name, slot, tooltip key, icon, stat override, upgrades/infusions). Gear Notes (English) and Gear Notes (Spanish) hold the little **Note** popups, e.g. the relic note under the gear table.
- **Overview:** updated text, used-in list, boons, conditions, radar chart stats (name/value 0–5/description), bottom note.
- **Build Section:** layout (split or single), build options tabs, template button, skills/pets notes, in-game build template code `[&...]`, trait options, defiance bar table, right-side gear-note anchor, Fractal route reference (sections, mini-events, bosses, consumables, opener skill bars).
- **Gameplay Side Cards:** side panel cards (title, description, list items).
- **Rotation:** warning, relic loadouts (key/label/sections/steps/loops), pre-casting presets (Pug/Static style tabs) or a single pre-cast panel.
- **Page Content (Markdown + section markers):** the body text between the structured sections, e.g. overview description and gameplay text.

### Section markers

The body uses markers that place the structured form sections on the page:

| Marker | Places |
| --- | --- |
| `[[build-header]]` | Header (icon, title, subtitle, language selector) |
| `[[overview]]` | Overview info card and radar chart |
| `[[gear]]` | Gear & Equipment table |
| `[[build-layout]]` | Build section, template button, notes, route reference |
| `[[side-cards]]` | Gameplay side cards |
| `[[rotation]]` | Rotation and pre-casting |
| `[[gear-note:relic]]` | A single gear note anchored in the right column (used by route pages) |

You can reorder markers to reorder sections, or add ordinary Markdown between them. **Leave the body empty** to use the default order (`build-header`, Overview, Equipment, Build, Gameplay, Rotation). Use **Raw** mode in the Markdown editor when the page contains custom HTML or `{{...}}` shorthand; **Rich Text** mode is nice for prose-only sections and guides.

### Tooltip / icon shorthand (quick reference)

In any Markdown body, list item, note, or step you can use `{{key}}`. Keys come from `data/glossary.yml` (built-in entries for the current builds; inspect any existing page for examples). If a key is not in the glossary, provide a visible label: `{{my-new-skill|My New Skill}}` — the site looks the skill/trait/item up by name on the GW2 API and auto-fills the icon and tooltip.

| Syntax | Result |
| --- | --- |
| `{{sic-em}}` | Icon + visible label + tooltip |
| `{{sic-em|Sic 'Em!}}` | Override the visible label (good for translations/new keys) |
| `{{sic-em|icon=icons/overview/sic-em.png}}` | Override the icon path |
| `{{icon:storm-spirit}}` | Small icon-only tooltip (used in rotation steps) |
| `{{bar:we-heal-as-one}}` | Route-box opener skill icon |
| `{{cons:sigil-force}}` | Route-box consumable icon |
| `{{trait:predators-cunning}}` | Big trait icon tile |
| `{{plain:detonate}}` | Icon + coloured label, no tooltip |
| `{{text:skill|Power Soulbeast}}` | Coloured label only, no icon |
| `{{cc:daze}}` / `{{cnd:chilled}}` | Status-control / condition icon + label |
| `{{strip:weapon=Hammer;unleashed=2,4,5}}` | Weapon skill strip placeholder |
| `{{plus}}` | Styled plus separator |
| `[[tip: text]]` | Small grey tip line inside rotation content |

The body also supports the small directives used by Soulbeast/Scrapper notes: `::note-label:: Text`, `::skill-line:: Text`, `::food-row:: key1|key2`, and `::sub-start ... ::sub-end` around a sub-list.

### Images

- Upload new images in the CMS **Media** tab (or beside an image field). Files go to `docs/assets/uploads/`; the Media tab shows a path like `/Fractal-Meta-Builds-Guides/assets/uploads/my-image.png`.
- Paste that path into Markdown image syntax `![alt](/Fractal-Meta-Builds-Guides/assets/uploads/my-image.png)` or into a path field (Header Icon Image, Gear Artwork, icon override). Build hooks convert it to the correct relative URL for GitHub Pages and Cloudflare previews.
- Existing site icons live under `docs/icons/` and `docs/assets/`; use their relative path such as `icons/soulbeast.svg` or `assets/soulbeast-art.png`.
- To add a new Blish-HUD-style square icon to the sidebar, place it in `docs/icons/builds/<build-slug>.png`; new builds with that filename automatically use it as the menu icon.

### Editing sidebar/menu and site text

- **Menu & Site Settings → Sidebar Build Menu (Reorder Here)**: drag categories/builds to reorder, rename builds, change status dot, subtitles, URL (`builds/<slug>/`), and linked pages (`builds/<file>.md` and any `-es.md` translation). The menu order comes from `data/menu.yml`, not from the CMS list order.
- **Menu & Site Settings → Site Text & Labels**: site title, search placeholder/labels, status labels, unavailable label, Guides label.
- **Site Pages → Home Page**: home page Markdown.

---

## 4. Creating a new build (from scratch)

1. **Builds → New Build**.
2. Fill the header fields:
   - **Title** (required) — also becomes the default filename slug, e.g. `Power Reaper` → `power-reaper.md`.
   - **Header Icon Image** — upload/reuse a square icon, e.g. `icons/soulbeast.svg`.
   - **Subtitle**, **Language Selector Label** (default `Language`), optional **Menu Icon** (`icons/builds/<name>.png`), **Menu Status**, **Menu Subtitles**, **Menu Category**.
3. Fill only what the build needs:
   - Start with **Build Section**: set Layout (`split` for route+left column like Soulbeast, `single` like Scrapper), add build options, skills note, copy-build code `[&...]`, traits, defiance table, optional route.
   - Add **Equipment** (Gear object) if the build uses the gear table.
   - Add **Overview** (info card + radar) if wanted.
   - Add **Rotation** with one loadout key (e.g. `bloodstone`) and steps; use key `firework` only if you want the special Frost Trap/Signet swap for Relic of Fireworks. Add pre-casting presets if wanted.
   - Add **Gameplay Side Cards** if wanted.
   - Leave **Page Content** empty to get the standard section order, or paste markers/text as in Power Soulbeast.
4. Click **Save** (creates draft PR). Test the draft preview.
5. Publish. The page appears at `/builds/<slug>/`. The sidebar automatically shows any published build that is not yet in `data/menu.yml` under **New builds**.
6. To place it in Dps / Alacrity Dps / Quickness Dps / Support:
   - Open **Menu & Site Settings → Sidebar Build Menu**.
   - Add a build entry in the desired category: Build Name, Icon Path, Status, Subtitles, Page URL `builds/<slug>/`, Linked Markdown Pages `builds/<slug>.md`.
   - Save and publish. It will disappear from New builds automatically once linked in `menu.yml`.

### Duplicating a build (fastest way to add a similar variant)

1. Open the source build (e.g. **Power Soulbeast**).
2. Use the entry's **Duplicate** action (three-dot menu / entry list menu; if your Sveltia version does not show it, create **New Build** and copy the fields you need).
3. Change **Title**, and edit fields you need.
4. **Important for copies:** if it is a translation of another page, set **Base Page Slug** to the English page's filename (e.g. `power-soulbeast`) and add Language Links so the gear/classes stay shared. For an ordinary new build leave **Base Page Slug** empty and remove/replace the copied Language Links.
5. Check the Menu fields (icon/status/subtitles) and remove/edit old body text references.
6. Save draft → test → Publish.

> The filename/slug is derived from the Title on creation. If you already created a file and want a different URL, rename it in GitHub (or create with the desired title). Language variants in this site use a filename suffix `-es.md` and `base_slug` pointing to the base English file, so the Spanish URL stays `power-soulbeast-es/` while sharing the base page's gear data.

### Deleting and restoring

- **Delete:** open the entry → entry menu → **Delete entry** (creates a draft deletion PR; publish/merge to remove it live).
- **Restore:** as described in §2 — revert the deletion commit, or re-create/copy the entry from git history/backup. Restoring a build also requires re-adding it to `data/menu.yml` if it was removed there.

---

## 5. Creating and editing Guides

**Guides → New Guide**:

- **Title** — shown as heading and sidebar link.
- **Summary** — short one-line text shown under the sidebar title and on the Guides index list.
- **Sort Order** — lower numbers appear first in the sidebar (use 10, 20, 30... to reorder easily).
- **Content** — rich-text or raw Markdown; supports images via Media and the same `{{key}}` shorthand as builds.

Save → draft preview → Publish. The guide appears at `/guides/<slug>/`; the sidebar gets a **Guides** section automatically listing every guide, and `/guides/` shows the auto-generated list (via `<!-- guide-list -->` in `docs/guides/index.md`). Delete/reorder/restore works like builds.

---

## 6. Testing checklist after setup / edits

Run these in order on the admin site:

1. **Login test:** open `/Fractal-Meta-Builds-Guides/admin/`, sign in with GitHub. You should see Builds, Guides, Site Pages and Menu & Site Settings collections. If login fails, recheck the Worker URL and `ALLOWED_DOMAINS` in Cloudflare.
2. **Existing build edit:** edit Power Soulbeast's Subtitle, Save draft, check the preview/draft PR shows the changed subtitle, then either Publish or discard the draft. (Use a harmless change and revert/publish as appropriate.)
3. **Gear note/Markdown edit:** edit a Gear Note body on a build, verify the Note popup renders bold/tooltip icons in preview.
4. **New build test:** create a test build with just Title + Subtitle (leave body empty), Save/Publish. Expected: `/builds/<slug>/` renders with default section headings, and the sidebar shows it under **New builds**. Delete it after testing.
5. **New build with options/rotation:** duplicate Soulbeast or create one with a build option, gear tab, rotation step containing `{{icon:sic-em}}`, and a route section. Verify icons/tooltips populate in the browser (needs internet for GW2 API/armory).
6. **Guide test:** create a short Guide, check `/guides/` and the sidebar **Guides** section, reorder with Sort Order, then delete/restore.
7. **Menu reorder test:** in Sidebar Build Menu, reorder two categories or builds, publish, verify sidebar order changes; add a new build into a category and remove it from New builds.
8. **Draft/publish/undo test:** save a visible change as draft and verify live site still old; publish and verify live updates after Pages deploy; revert the commit on GitHub and verify the old content returns.
9. **Deleted restore test:** delete a test entry and publish, then revert the deletion commit on GitHub and verify it returns.
10. **Media test:** upload a PNG in Media, insert into a build/guide, publish, verify it displays on GitHub Pages; verify the same in the Cloudflare Pages draft preview if configured.

If the CMS shows a config error, check that `docs/admin/config.yml` is valid YAML (2-space indentation) and that `docs/admin/index.html` still loads Sveltia CMS. Local check:

```powershell
.\.venv\Scripts\python.exe -c "import yaml; yaml.safe_load(open('docs/admin/config.yml', encoding='utf-8'))"
.\.venv\Scripts\python.exe -m mkdocs build
```
