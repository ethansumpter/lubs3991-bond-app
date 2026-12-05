# LUBS3991 Bond Mobile App

Repo for Bond, an app that matches small businesses so they can collaborate.

## Layout

| Folder | What it is | Rules |
| --- | --- | --- |
| `bond-app/` | The Expo / React Native app | [`bond-app/AGENTS.md`](bond-app/AGENTS.md), [`bond-app/CLAUDE.md`](bond-app/CLAUDE.md) |
| `promo-video/` | The Remotion promo video | [`promo-video/AGENTS.md`](promo-video/AGENTS.md) |
| `brand/` | Brand kit, app screenshots and video storyboard frames | Reference only |

## Rules

- `bond-app/` and `promo-video/` are separate projects, each with its own
  `package.json` and lockfile. Run commands from inside the project's folder,
  and never import code from one into the other.
- Neither project loads files from `brand/` at runtime. Copy what's needed into
  the project (the promo video does this with `npm run sync-assets`).
- `brand/bond-brand-kit.md` is the source of truth for brand, voice and visual
  style. `bond-app/docs/` is the source of truth for how the app works.
- Before finishing a change, run `npm run check` in `bond-app/` or
  `npm run lint` in `promo-video/`. CI runs the same checks and blocks
  publishing if they fail.
- Pushing to `main` publishes the app (`.github/workflows/publish-bond.yml`).
  Don't rewrite history that's already pushed.
