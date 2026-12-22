# KrishCraft.minecraft (static site)

A static GitHub Pages site for Minecraft Bedrock add-ons and packs. Bedrock only.
No build step, no backend, no database. Works from `index.html` directly too.

## Files

- `index.html` - page layout (nav, hero, search, filters, cards area, install steps, footer)
- `style.css` - colours and layout (mobile first, dark navy theme with cyan glow and green download buttons)
- `script.js` - draws cards from the list, runs search, filters, nav and empty states
- `mods-data.js` - the list of files. Edit this to add, change or remove items. Loaded with a normal `<script>` tag, so it also works when the file is opened locally.
- `mods/` - the actual `.mcaddon` / `.mcpack` files (byte-identical to the originals)
- `images/` - card photos (and, for a video card, a short loop video `.mp4` plus its poster frame)
- `background.png` - hero banner (the logo is already in the image)
- `HOW-TO-ADD-MODS.md` - beginner guide (Hinglish)
- `START-HERE.txt` - three-line publish guide
- `.nojekyll` - tells GitHub Pages to serve the files as they are

## Publish on GitHub Pages

1. Create a new repository on GitHub.
2. Upload all files and folders from this folder (keep the folder structure).
3. Settings > Pages > Deploy from a branch > `main` > `/ (root)` > Save.

The site will be at `https://<your-username>.github.io/<repository-name>/`.

## Adding content

See `HOW-TO-ADD-MODS.md`. Short version: put the file in `mods/`, the photo in `images/`, and add one block in `mods-data.js`.

Some limits to know:
- GitHub's browser uploader takes files up to 25 MB each. GitHub blocks any file over 100 MB in a repository. For bigger files, use a GitHub Release and set `externalUrl` to its link.
- Only the repository owner can change the site. The "Add mods" steps above are done by editing files in GitHub.

## What is not built yet (and why)

- **Admin upload page.** A real upload page needs a backend, because GitHub Pages only serves static files and cannot save uploads. Options that fit this site:
  - Decap CMS (formerly Netlify CMS): an editor page that saves changes into this repository, works with GitHub Pages.
  - Supabase or Firebase: a small database and file storage, with a login-protected upload page.
- **Ratings, featured/popular rows, galleries, version history, creator profiles.** Hooks are only described in comments in `script.js` and `mods-data.js`. No fake numbers, stars or items are shown.
- **Analytics or download counts.** None are tracked.

## Honesty notes

- Every card's creator and description come from the pack's own `manifest.json` (or the pack's own text). If a pack does not name a creator, the card shows a dash.
- The Minecraft version label on every card is set to 26.62 by the site owner's instruction. It is not the pack's `min_engine_version` from its manifest, which can be lower.
- The "date" on each card is the newest file date inside the pack zip. The shaders added on 2026-12-22 use the date they were added to the site.
- Files are provided by the site owner. The footer says this.

## Testing

Checked locally in a headless Chromium browser at 360 px and 1280 px: no console errors, 4 cards with images, download links point to existing files, search/filter/nav work, empty states show, no horizontal scrolling at 360 px. This was not tested on a real phone or on GitHub Pages itself.
