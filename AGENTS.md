# BLUETO

Blue Tomato's React component library, published to npm as `@blue-tomato/blueto` and as a Storybook at blueto.blue-tomato.com.

## Checks

Before calling work done:

- `npm run lint` formats with dprint and applies oxlint's fixes.
- `npm run check` passes: formatting, oxlint, `tsc` and the tests of the changelog parser, which also parse `CHANGELOG.md`.
- `npm run build` and `npm run build:storybook` succeed.

## Workflow

- `main` is the only branch. Pull requests into it are merged first; what a review finds is fixed afterwards in commits on `main`, not sent back as review comments.
- After a push, watch the GitHub Actions runs it started until they finish (`gh run list --commit "$(git rev-parse HEAD)"`, then `gh run watch <id> --exit-status`) and fix what fails: the local checks do not cover a clean `npm ci` on Linux. On `main`, **Release** starts only once **Check** has completed, so watch Check, then the Release run that follows it.
- When a push carries a version section, that Release run is the release: confirm the tag, the package on npm, the GitHub release and the `storybook` job. Report a failed run with its failing step's log (`gh run view <id> --log-failed`), and never re-run one without approval. When `storybook` alone failed, re-running that one job is the fix.

## The changelog is the release button

[`CHANGELOG.md`](CHANGELOG.md) is not documentation about releases, it is what causes them. A version section reaching `main` is a release request: Check passes, the Release workflow reads the newest section, and that version's tag, npm package, release notes and Storybook all follow from it. Nearly every push adds no section and releases nothing.

- **There is no `[Unreleased]` section here, and adding one is not how to record a change.** The parser rejects it. The file gains a section only when a release is cut, written then from the commits since the last tag.
- **Never add a version section unless the user asked for a release.** There is nowhere to park an entry: a section is a release.
- An entry follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/): the six categories in the specification's order, one line per change, written for the developer who uses the package. Internal work gets no entry.
- A release may open with `### Highlights`, above the categories: the few bullets somebody skims to learn what it is about, each `- **Theme** - what they can now do, and where`. Nothing appears there that is not already an entry below, so it is written last, from the ledger. A release whose answer is "bug fixes" has none, and then the section is absent rather than thin.
- Versions are `X.Y.Z` and move one step at a time. `npm run notes` prints what the release page would say.
- `package.json` carries no version: the release job stamps it from the section, so the changelog stays the one place a version is decided.
- Tags are the bare version, `1.11.0` without a `v`, like every release on the releases page.

## Design sources

- Figma holds the components in file `rUIq4O2W7nCzofq3nFoURP` (BLUETO-Components) and the tokens, icons and logos in `4BjT8a6YN5icL5bpEfsszx` (Foundation). Behaviour Figma does not draw is specified in Blue Tomato's Confluence. Each story's `parameters.links` holds its Figma node and Confluence tiny link; a story without a `figma` link has no design in Figma.
- Figma draws strokes inside the box, so its padding counts from the outer edge: 8/16 with a 1 px border is `calc($space-8 - 1px) calc($space-16 - 1px)` in CSS.
- Judge Figma by what is drawn, not by layer names, which are often wrong. Its "Vertical" product tile is the cart row, `ProductTileHorizontal`; its default tile is `ProductTileVertical`.
- Widths Figma gives components that stretch are examples, not specs.
- Some departures from Figma are deliberate:
  - Checkbox and RadioButton show their error with an icon and stop at a text field's width, a design decision Figma does not show yet.
  - The Tooltip variant `black` is Figma's "Grey": grey-1, which Button calls black.
  - PageLoadingIndicator stays `sky-1`, though its spec names sky-4, which would be nearly invisible.
  - Third-party logos in Figma's icon set (Trusted Shops, kununu and others) are embedded bitmaps of up to 900 KB, so they stay out of the icon set until vector versions exist.

## Conventions

dprint and oxlint settle formatting and lint. Beyond them:

- A component is one `.tsx` file with a `.module.scss` of the same name; it gets a folder with `index.tsx` only when it has sub-components. Its stories live in `src/stories/components/`, as `.ts` unless they contain JSX.
- `type Props = React.ComponentProps<"element"> & { ... }`, destructured with inline defaults, with `...props` spread last onto the element `ref` should reach: refs are plain props (React 19). The default export is at the end of the file.
- Order alphabetically wherever order carries no meaning: props, destructuring, JSX attributes after `key` and `ref`, union members, object keys, exports.
- `classNames(className, styles.base, condition && styles.modifier)`, with flat camelCase modifier classes.
- SCSS starts with `@use "@/index.module.scss" as *;` and uses its tokens: `$space-*`, the colour variables, the `font-*` mixins and `@include mediaQuery(s)` for breakpoints. Declarations come before `@include`s and nested rules.
- Every text a component shows or announces is a `...Text` prop with an English default (`moreText` takes the count). Prices come in formatted by the shop.
- Every component is exported from `src/components/index.ts`, and its story file has a `Default` story.
- No comments, except a why that the code cannot carry (an external constraint) and the reason of a lint suppression.

## Storybook

- `.storybook/theme.ts` spells out its token colours as hex, because Storybook's manager bundle cannot import SCSS.
- The favicon is the tomato, copied to `.storybook/favicon.svg`: BLUETO's planet exists only as a raster that blurs at 16 px, and Storybook takes a favicon only from a file named `favicon.svg`.
- `.storybook/manager.ts` rewrites the tab title's `⋅ Storybook` ending to `⋅ BLUETO`, because Storybook writes that ending on every navigation and has no setting for it.
- Storybook loads Open Sans itself; the library leaves the font to the shop.

## Dependencies

- Vite stays on 7 until `@laynezh/vite-plugin-lib-assets` and `vite-plugin-externalize-deps` support 8, and Storybook's build fails on Vite 8.
- dprint stays on 0.66.3: 0.67.1 has no `@dprint/darwin-x64` package on npm, which makes `npm ci` fail on every platform.
- TypeScript stays on 6, because api-extractor, which `unplugin-dts` bundles the declarations with, fails under 7.
- The CSS ships as `lib/blueto.css`, which consumers import themselves.
