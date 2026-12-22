## Design

Follows the playbook guide **terminal-ui** (`~/dev/playbook/terminal-ui`,
adopted 2026-12-17 on branch `redesign/terminal-ui`). Copied from its kit, never
imported: `src/styles/app.css` (themes and tokens); `src/lib/theme.ts` is a
cut-down `appearance.ts`.
The kit's React `Frame` is ported to `src/components/frame` (Astro, no React on
the site). Use theme tokens (`bg-card`, `text-muted-foreground`, `text-brand`,
`border-border`), never raw colors.

Deliberate departures from the guide, because this is a sales site, not an app:

- Wide layout (`max-w-6xl`, multi-panel grids on desktop) instead of the
  phone-width column; top bar with section links instead of a bottom tab bar.
  On phones (below `sm`) the links, language and theme move into a `[menu]`
  panel under the bar (the guide's "more" sheet, as a framed drop-down).
- Headlines and sales copy keep normal case; only UI chrome is lowercase.
- Two themes only: `dark` (the kit's oled) and `light` (the kit's day), toggled
  in the top bar. First visit follows the system setting; a pick is saved in
  localStorage and painted before first render by the inline script in
  `layouts/base`.
- The accent is fixed: the zar yellow `#f8c301`, no accent picker (it is the
  brand). `--brand` is the yellow as a fill or line; `--brand-ink`
  (`text-brand-ink`) is the accent as text: yellow on dark, dark ink on light,
  where yellow text fails contrast. Never use `text-brand`. Headline accent
  words use `.brand-mark` (a highlighter stroke on light).
- `--muted-foreground` on dark is lighter than the kit so body text reaches
  4.5:1 (the kit's night value is only 3.8:1).
- No shadcn, tw-animate-css or confetti/xp-rise animations (not needed).
- The OG render pages (`layouts/og`) use the same `terminal-ui` dark `Frame`
  look (`og-es.png` and `og-en.png` regenerated from a production build).

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
