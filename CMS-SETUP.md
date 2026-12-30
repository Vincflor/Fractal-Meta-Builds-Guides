# Sveltia CMS Admin Setup & Guide

The admin panel lives at `/Fractal-Meta-Builds-Guides/admin/` (source: `docs/admin/`).
No passwords, tokens, or OAuth secrets are stored in this repository or in the browser.

## 1. Free GitHub Login (Cloudflare Worker OAuth)
GitHub Pages cannot run a server-side OAuth callback, so Sveltia CMS uses a free **Cloudflare Worker** to handle GitHub login securely:

1. Create a free Cloudflare account if you do not have one.
2. Deploy the official **Sveltia CMS Authenticator** worker (`https://github.com/sveltia/sveltia-cms-auth`) to Cloudflare Workers (free tier).
3. In GitHub → **Settings → Developer settings → OAuth Apps → New OAuth App**:
   - **Homepage URL:** `https://vincflor.github.io/Fractal-Meta-Builds-Guides/`
   - **Authorization callback URL:** `https://<YOUR-WORKER-URL>/callback`
4. Store `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, and `ALLOWED_DOMAINS=vincflor.github.io` as **Cloudflare Worker secrets/variables** (never in this repo).
5. Update `base_url` in `docs/admin/config.yml` to your worker URL.
6. Only GitHub accounts with write access to `Vincflor/Fractal-Meta-Builds-Guides` (your account) can save changes.

## 2. Full-Page PR Previews (Cloudflare Pages Free)
Production stays on GitHub Pages (`https://vincflor.github.io/Fractal-Meta-Builds-Guides/`).
For real full-page previews of drafts before publishing:

1. In Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
2. Select `Vincflor/Fractal-Meta-Builds-Guides`.
3. Build settings:
   - **Production branch:** `main`
   - **Build command:** `pip install mkdocs-material && mkdocs build`
   - **Build output directory:** `site`
4. Cloudflare Pages automatically posts a unique preview URL on every Sveltia draft pull request.

## 3. How Drafts, Undo & Restore Work
- **Drafts (`publish_mode: editorial_workflow`):** Saving a draft creates a GitHub Pull Request instead of publishing straight to `main`. Change status **Draft → In Review → Ready → Publish** when ready.
- **Reordering builds:** Reorder categories and builds inside **Menu & Site Settings → Sidebar Build Menu (Reorder Here)** (`data/menu.yml`).
- **Preserving custom Soulbeast HTML:** When editing existing build pages with custom tooltips/classes, keep the Markdown editor in **Raw** mode so custom attributes are preserved.
- **Undo a published change:** In GitHub → repository **Commits**, open the commit (or merged PR) and click **Revert**.
- **Restore a deleted file:** In GitHub → **Commits**, find the commit that deleted the file and revert it, or restore any pre-migration file from the backup tag:
  ```bash
  git checkout pre-cms-backup-2026-12-30 -- <path/to/file>
  ```
- **Offline backup:** Verified copy is stored at `D:\Fractal-Meta-Builds-Guides-backup-2026-12-30\`.
