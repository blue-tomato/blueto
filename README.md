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

How to work on BLUETO and how it is released is in [CONTRIBUTING.md](CONTRIBUTING.md).
