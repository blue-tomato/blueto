# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Adding a version section here is what publishes a release, so this file is the one place a version is decided: see [Releasing](CONTRIBUTING.md#releasing). Versions that shipped before this file existed are on the [releases page](https://github.com/blue-tomato/blueto/releases).

## [1.12.0] - 2026-12-21

### Highlights

- **A branded Storybook** - blueto.blue-tomato.com wears BLUETO's logo and colours, follows the system's light or dark setting and shows the components in Open Sans, as the shop does.

### Changed

- The Storybook shows BLUETO's logo, colours and tab icon, and follows the system's light or dark setting.
- Story addresses lose their `blueto-` prefix, as the stories no longer sit under a `BLUETO` group: update links such as `?path=/docs/blueto-components-button--docs` to `?path=/docs/components-button--docs`.

### Fixed

- Stories render in Open Sans, as in the shop, instead of whatever font the machine substitutes.

## [1.11.0] - 2026-12-21

### Highlights

- **Accordion and Dropdown** - `Accordion` shows questions and answers, `Dropdown` picks one option and selects by typing.
- **React 19** - every component takes `ref` as a plain prop, and React 18 is no longer supported.
- **Closer to Figma** - buttons, form fields, product tiles, the slider and the tokens follow the BLUETO designs.
- **Translatable texts** - every text a component shows or announces is a prop with an English default, and prices come in formatted.

### Added

- `Accordion`, with an optional headline, a white or grey background and one or several open items.
- `Dropdown`, in a large and a small size, with an icon, keyboard control and typeahead; `name` submits its value with a form.
- `Skeleton` `lines` shows a text placeholder as several lines.
- Text props with English defaults: `moreText`, `wishlistAddText`, `wishlistRemoveText`, `originalPriceText` and `salePriceText` on the vertical `ProductTile`; `colorText`, `sizeText`, `quantityText` and `removeText` on the horizontal one; `nextText` and `previousText` on `Slider`; `navigationText`, `nextButtonText` and `previousButtonText` on `Pagination`; `navigationText` on `Breadcrumb`; `revealText` on `PasswordField`; `minText` and `maxText` on `RangeSlider`.
- The spacing tokens `$space-56`, `$space-72` and `$space-80`, and the `mediaQuery(xs | s | m | l | xl)` mixin for breakpoints.
- The icons `functional.arrowdownFilledPurple`, `functional.arrowleftFilledPurple`, `functional.arrowrightFilledPurple`, `functional.arrowupFilledPurple`, `functional.menuDefaultBlue`, `support.bundleBlack`, `support.bundlePurple` and `support.helpOutlineBlue`.
- The `ColorToken` and `SpacingToken` types, naming the keys of `styles`.

### Changed

- Requires `react` and `react-dom` 19.
- `TextField`, `PasswordField` and `TextArea` pass `ref`, `id`, `className` and their other props to the input; `TextArea` takes textarea attributes, so `value`, `onChange`, `name` and `rows` reach it.
- `Checkbox` and `RadioButton` take their input's props directly and pass `ref` to it, so move whatever you passed in `inputProps` onto the component. `error` is a string or `true`.
- `ProductTile` takes `price` and `salePrice` as formatted strings, such as `"€ 129,95"`, and every colour option needs a `label`. The vertical tile's props go to the tile, not to a link around it.
- `Button` defaults to `type="button"`, and `loading` blocks clicks.
- `Slider` shows five columns by default. Its arrows hide on touch devices instead of below 768 px, and turn disabled at either end instead of disappearing.
- `PageLoadingIndicator` shows its bar only for loads that take longer than half a second.
- `RangeSlider` applies a typed value on Enter as well as when the field loses focus.
- `Tooltip` keeps 16 px from the window's edges and closes on Escape.
- `font-20` has a 30 px line height.
- The styling follows Figma: grey-3 disabled buttons, tertiary buttons as wide as primary ones, 38 px size buttons, 42 px text fields, the product tile's flags, size chips and cart row, the slider's 32 px arrows and the range slider's thumb.
- `styles` types every token's value as `string`.

### Removed

- The `Button` variant `tertiary-grey`.
- `$space-40` and `styles.space40`.
- `imageUrl` on `ProductTile` colour options, and `active` and `disabled` on its size options, which nothing showed.

### Fixed

- `Pagination`'s left arrow called `onNextButtonClick` and its right arrow `onPreviousButtonClick`. If you swapped your handlers to make up for it, swap them back.
- The vertical `ProductTile` no longer hides one more option on every resize, and its image no longer stretches.
- `RangeSlider` shows the selected range from the first render.
- `Breadcrumb` marks the current page for screen readers.
- `Table` renders its header as header cells, and an overflowing table can be scrolled with the keyboard.
- Screen readers announce `NotificationBanner`, name each `Accordion` panel by its question, take only the label as a text field's name and skip decorative icons.
- `Skeleton` keeps `ref`, `className` and its props once loaded.
- `Skeleton` and `Slider` respect reduced motion.
