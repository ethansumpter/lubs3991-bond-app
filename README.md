# LUBS3991 Bond Mobile App

Bond matches small businesses by their skills, so owners can trade expertise,
collaborate and grow together.

**Live web demo:** https://bond-lubs3991.expo.app/

## What's in this repo

| Folder | What it is |
| --- | --- |
| [`bond-app/`](bond-app) | Bond, the Expo / React Native mobile app. Start with [`bond-app/README.md`](bond-app/README.md); product and design docs are in [`bond-app/docs/`](bond-app/docs) |
| [`promo-video/`](promo-video) | Bond's promo video, built with [Remotion](https://www.remotion.dev/docs) from the app screenshots. See [`promo-video/README.md`](promo-video/README.md) |
| [`brand/`](brand) | Shared brand material: the brand kit ([`bond-brand-kit.md`](brand/bond-brand-kit.md) and its source PDF), app screenshots and the promo video's storyboard frames. Neither project loads files from here; copy what you need in |

`bond-app/` and `promo-video/` are separate projects, each with its own
`package.json`. Run a project's commands from inside its folder.

## Publishing

Each push to `main` that changes `bond-app/` runs
[`.github/workflows/publish-bond.yml`](.github/workflows/publish-bond.yml). It
deploys the web build to EAS Hosting (https://bond-lubs3991.expo.app/) and
publishes an EAS Update you can open in Expo Go. It needs the `EXPO_TOKEN`
repository secret, and only runs once [`check.yml`](.github/workflows/check.yml)
(lint, typecheck and the demo-data check) passes.

Pull requests that change `bond-app/` get their own web and Expo Go preview,
posted as a comment on the PR
([`preview-bond.yml`](.github/workflows/preview-bond.yml)). To get the promo
video without setting up Remotion, run **Actions → Render promo video**
([`render-promo.yml`](.github/workflows/render-promo.yml)).
