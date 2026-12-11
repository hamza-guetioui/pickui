# Changelog

## Unreleased

- **New: Isometric 404 and Isometric Error.** Status-page illustrations on one isometric wireframe web page. 404 in three versions (wireframe, neon, voxel); Error in six (glitch, plug, cable, fuse, socket, strike). Colours are props; reduced motion shows the finished drawing.

- **Search (⌘K):** fixed-height panel, “Try” suggestion chips, recently opened items first, typo-tolerant “Closest matches”, close and clear buttons, kind icons and taglines on every result. Command Palette gains optional `suggestions`, `recentKey` and item `description`.
- **Header:** GitHub button has the GitHub icon (icon-only on tablet). A top bar and a “Preparing page…” pill show while a page is loading after a click.

- **Extension pages are download-only:** a clear **Download ZIP** button (`/download/<slug>.zip`: source file(s) + README with usage and props) and the live preview. No code tab, AI prompt, CLI or v0 on extension pages.

- **Packages → Extensions.** The section is now *Extensions* (drop-in page layers). Kept and rebuilt: Ghost Walker (translucent ghosts that hide behind screen edges, page-interaction mode, prankster mode with 10×3 reactions), Tab Tricks (fun + useful versions), Fireflies (fireflies, snow, paper and leaves with real-world physics and shadows). Removed: Screen Pet, Edge Dock, Snow Pile, Page Gravity, Page Notes, Shy Button, Easter Eggs, Rain Glass, Page Shatter, Promo Plane, Peek Promo, Scroll Reward, Exit Whisper, Sponsor Flip.

- Games replaced: Bug Runner, Snake.dev, Ship It!, Brick Breaker, Pong and Bug Invaders (ported from guetix.com, restyled "neon night") on a shared `arcade-cabinet` shell. Removed: F1 Reaction Lights, Typing Racer, Hue Hunt.
- Stack Tower reimagined: glass slabs, ghost guide, combo chimes + sparks, altitude zones (City → Clouds → Stratosphere → Orbit), cinematic pull-back on game over, optional sound/haptics.
- Memory Flip reimagined: holographic tilt cards, start peek, light beams between pairs, streak multipliers, hints, 4 growing levels, best score, arrow-key navigation.

- Site-wide Tab Tricks: while the tab is in the background the favicon layers gently breathe apart and the title alternates with one short line; restored on return (reduced motion → still icon).

- The catalogue is now the home page (`/`); `/components` 308-redirects there. Docs stay at `/components/<slug>`.

- New brand: isometric layer-stack mark (the top layer is "picked"), favicon, README logo (`scripts/brand.mjs`).
- SEO: per-component Open Graph + X images, JSON-LD (WebSite, ItemList, SoftwareSourceCode, BreadcrumbList),
  richer metadata, `noindex` on error pages.
- Custom 404, error and global-error pages (built with the Signal Lost component).
- Catalogue previews: staggered mounting, early chunk download, shimmer + fade-in, per-preview error boundary
  with Retry, and no restart when scrolling back a little.

## 0.1.0 — initial open-source release

- 94 entries: 42 components, 22 blocks, 8 templates, 17 packages, 5 games.
- Docs site with live previews, Animated / Regular variants, copy-code, AI prompt and "Open in v0".
- shadcn registry at `/r/<slug>.json` (installs to `components/pickui/`).
