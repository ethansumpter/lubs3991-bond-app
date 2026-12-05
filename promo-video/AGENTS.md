# Bond promo video (Remotion)

A Remotion project that renders Bond's promo video. It's separate from the Expo app
(`../bond-app`). See [README.md](README.md) for the scene list, code layout
and commands.

## Remotion skills

The Remotion agent skills are committed in `.agents/skills/` (pinned in
`skills-lock.json`), with `.claude/skills/` symlinks for Claude Code. To update
them, run `npx -y skills@latest add remotion-dev/skills -y` in this folder.

Follow the `remotion-best-practices` skill. It routes to the others, such
as markup, transitions, render and studio. Docs: https://www.remotion.dev/docs

## Rules

- Drive every animation from `useCurrentFrame()` with `interpolate()` / `Easing`.
  CSS transitions, CSS animations and `Math.random()` don't render correctly.
- Add `@remotion/*` packages with `npx remotion add <package>` so versions match.
- Keep `durationInFrames` in `src/Root.tsx` equal to the sum of the scene
  lengths in `src/BondPromo.tsx` minus each transition's length. The comment in
  `Root.tsx` shows the sum.
- Brand: follow `../brand/bond-brand-kit.md`.
  - Use a flat Platinum `#F0F3F5` background with no gradients or glows. It must
    match the screenshots' own background, so the cropped chat bubbles blend in.
  - Use Lexend only and Grape `#544A63` text.
  - Highlights are a powder-blue pill with grape-deep text.
  - Green and red are only for the Pass/Like reactions in the swipe scene.
- Don't invent app features. On-screen claims and labels should match what the
  app does, as described in `../bond-app/docs/`.
- The screenshots, app icon and fonts in `public/` are copies. Update them with
  `npm run sync-assets` rather than referencing files across folders.
  `public/crops/` is cut by hand.
- Check visual changes by rendering stills
  (`npx remotion still BondPromo <file> --frame=<n>`) before rendering the whole video.
- Run `npm run lint` (ESLint and typecheck) before declaring a change done.
- `out/` is gitignored, so don't commit rendered videos.
