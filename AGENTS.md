# BLUETO

Blue Tomato's React component library, published to npm as `@blue-tomato/blueto` and as a Storybook at blueto.blue-tomato.com.

## Checks

There are no tests. Before calling work done:

- `npm run lint` formats with dprint and applies oxlint's fixes.
- `npm run check` passes: formatting, oxlint and `tsc`.
- `npm run build` and `npm run build:storybook` succeed.

## Workflow

- `develop` is the working branch. Pull requests into it are merged first; what a review finds is fixed afterwards in commits on `develop`, not sent back as review comments.
- After a push, watch the GitHub Actions run for the pushed commit until it finishes (`gh run list --branch <branch> --limit 1`, then `gh run watch <id> --exit-status`) and fix what fails: the local checks do not cover a clean `npm ci` on Linux.
- Releasing (the version bump and the pull request from `develop` into `main`, whose push publishes npm, Storybook and a GitHub release) happens only when the owner asks for it.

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

## Dependencies

- Vite stays on 7 until `@laynezh/vite-plugin-lib-assets` and `vite-plugin-externalize-deps` support 8, and Storybook's build fails on Vite 8.
- dprint stays on 0.66.3: 0.67.1 has no `@dprint/darwin-x64` package on npm, which makes `npm ci` fail on every platform.
- TypeScript stays on 6, because api-extractor, which `unplugin-dts` bundles the declarations with, fails under 7.
- The CSS ships as `lib/blueto.css`, which consumers import themselves; the JavaScript does not import it.
