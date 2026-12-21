# [🪐 BLUETO](https://blueto.blue-tomato.com)

> the design system of Blue Tomato

![Logo](logo.png)

## Usage

```sh
npm install @blue-tomato/blueto
```

It needs `react` and `react-dom` 19. The styles ship as one stylesheet next to the components:

```tsx
import "@blue-tomato/blueto/lib/blueto.css";
import { Button } from "@blue-tomato/blueto";

const AddToCart = () => <Button variant="secondary">In den Warenkorb</Button>;
```

Every text a component shows or announces is a prop with an English default, such as `moreText` on `ProductTile` or `nextButtonText` on `Pagination`. Prices come in already formatted (`price="€ 129,95"`).

The design tokens are available in SCSS:

```scss
@use "@blue-tomato/blueto/lib/index.module.scss" as *;

.teaser {
	padding: $space-16;
	color: $blue-1;

	@include font-14-b;

	@include mediaQuery(s) {
		padding: $space-24;
	}
}
```

and in TypeScript as `styles` (`styles.blue1`, `styles.space16`).

## Development

1. Clone the repository via `git clone git@github.com:blue-tomato/blueto.git`
2. Run `direnv allow` inside of it, so [devbox](https://www.jetify.com/devbox) provides Node, or install Node 26 yourself
3. Run `npm ci`
4. Run `npm run dev`

| Command                   | What it does                                              |
| ------------------------- | --------------------------------------------------------- |
| `npm run dev`             | Storybook on port 6006                                    |
| `npm run lint`            | Formats everything with dprint and applies oxlint's fixes |
| `npm run check`           | Checks formatting, lints and type-checks without writing  |
| `npm run build`           | Builds the library into `lib/`                            |
| `npm run build:storybook` | Builds the static Storybook into `storybook-static/`      |
| `npm run build:analyze`   | Shows what the library build is made of                   |
