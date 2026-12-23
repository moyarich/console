# @moyarich/console-addon-filtering

Filter structured Console messages. Filter by message level, source, or text using built-in controls or an observable headless controller.

[Documentation and live examples](https://moyarich.github.io/console/)

## Install

```bash
npm install @moyarich/console @moyarich/console-addon-filtering react
```

Configure the `@moyarich` scope and authenticate with GitHub Packages as described in the [installation guide](../../../README.md#installation).

Required peer dependencies: `@moyarich/console-core@^0.3.0`, `react@>=18`. Requires Node.js 22 or later.

## Quick start

```tsx
import { Console } from "@moyarich/console";
import { createConsoleFilteringAddon } from "@moyarich/console-addon-filtering";

const addons = [createConsoleFilteringAddon()];

// Pass your application's structured messages to Console.
<Console messages={messages} addons={addons} />;
```

The addon is optional and can be combined with other Console addons. The host application remains responsible for supplying and retaining messages.

## Theme and sizing

Set public `--mr-console-filtering-*` properties on the Console, a surrounding theme container, or the addon control root. Private `--_mr-console-filtering-*` aliases resolve defaults inside the component; do not set private aliases directly. Control sizing inherits `--mr-console-panel-control-size` unless the addon overrides it. The controls wrap to fit their container by default; the level popover is also constrained to the viewport.

```css
.my-console {
  --mr-console-filtering-control-size: 40px;
  --mr-console-filtering-max-width: 32rem;
  --mr-console-filtering-padding: 4px 8px;
  --mr-console-filtering-gap: 8px;
  --mr-console-filtering-popover-min-width: 12rem;
  --mr-console-filtering-checkbox-size: 18px;
}
```

| Public sizing property                          | Default                                                                    |
| ----------------------------------------------- | -------------------------------------------------------------------------- |
| `--mr-console-filtering-control-size`           | `var(--mr-console-panel-control-size, 34px)`                               |
| `--mr-console-filtering-gap`                    | `6px`                                                                      |
| `--mr-console-filtering-padding`                | `2px 4px 2px 8px`                                                          |
| `--mr-console-filtering-radius`                 | `8px`                                                                      |
| `--mr-console-filtering-width`                  | `100%`                                                                     |
| `--mr-console-filtering-min-width`              | `0`                                                                        |
| `--mr-console-filtering-max-width`              | `100%`                                                                     |
| `--mr-console-filtering-height`                 | `auto`                                                                     |
| `--mr-console-filtering-min-height`             | `var(--mr-console-filtering-control-size)`                                 |
| `--mr-console-filtering-max-height`             | `none`                                                                     |
| `--mr-console-filtering-wrap`                   | `wrap`                                                                     |
| `--mr-console-filtering-overflow`               | `visible`                                                                  |
| `--mr-console-filtering-border-width`           | `1px`                                                                      |
| `--mr-console-filtering-font-size`              | `13px`                                                                     |
| `--mr-console-filtering-font-weight`            | `500`                                                                      |
| `--mr-console-filtering-line-height`            | `1.35`                                                                     |
| `--mr-console-filtering-font-family`            | `ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` |
| `--mr-console-filtering-box-shadow`             | `none`                                                                     |
| `--mr-console-filtering-focus-ring-size`        | `3px`                                                                      |
| `--mr-console-filtering-input-basis`            | `7rem`                                                                     |
| `--mr-console-filtering-input-min-width`        | `0`                                                                        |
| `--mr-console-filtering-input-padding`          | `4px 0`                                                                    |
| `--mr-console-filtering-actions-wrap`           | `wrap`                                                                     |
| `--mr-console-filtering-actions-gap`            | `4px`                                                                      |
| `--mr-console-filtering-button-min-height`      | `max(24px, calc(var(--mr-console-filtering-control-size) - 6px))`          |
| `--mr-console-filtering-button-radius`          | `6px`                                                                      |
| `--mr-console-filtering-button-padding`         | `3px 8px`                                                                  |
| `--mr-console-filtering-trigger-gap`            | `8px`                                                                      |
| `--mr-console-filtering-chevron-size`           | `7px`                                                                      |
| `--mr-console-filtering-chevron-stroke-width`   | `1.5px`                                                                    |
| `--mr-console-filtering-source-max-width`       | `180px`                                                                    |
| `--mr-console-filtering-source-padding`         | `3px 22px 3px 8px`                                                         |
| `--mr-console-filtering-focus-outline-width`    | `2px`                                                                      |
| `--mr-console-filtering-focus-outline-offset`   | `1px`                                                                      |
| `--mr-console-filtering-popover-width`          | `max-content`                                                              |
| `--mr-console-filtering-popover-min-width`      | `160px`                                                                    |
| `--mr-console-filtering-popover-max-width`      | `100vw`                                                                    |
| `--mr-console-filtering-popover-max-height`     | `100dvh`                                                                   |
| `--mr-console-filtering-popover-viewport-inset` | `12px`                                                                     |
| `--mr-console-filtering-popover-padding`        | `8px`                                                                      |
| `--mr-console-filtering-popover-border-width`   | `1px`                                                                      |
| `--mr-console-filtering-popover-radius`         | `14px`                                                                     |
| `--mr-console-filtering-popover-offset`         | `6px`                                                                      |
| `--mr-console-filtering-popover-gap`            | `2px`                                                                      |
| `--mr-console-filtering-popover-shadow`         | `0 14px 36px var(--mr-console-filtering-shadow-color)`                     |
| `--mr-console-filtering-option-gap`             | `9px`                                                                      |
| `--mr-console-filtering-option-padding`         | `8px 10px`                                                                 |
| `--mr-console-filtering-option-radius`          | `9px`                                                                      |
| `--mr-console-filtering-checkbox-size`          | `15px`                                                                     |
| `--mr-console-filtering-checkbox-margin`        | `0`                                                                        |
| `--mr-console-filtering-reset-padding`          | `var(--mr-console-filtering-button-padding)`                               |

Defaults that refer to another theme property follow the resolved value of that property. Existing color theme inputs remain available.

## Custom presentation

Expose a React-free `/headless` entry point for filter state, predicates and controller lifecycle. Support custom panel renderers and placement.

The root entry continues to provide the optional React filtering interface.

## Headless usage (0.4.0+)

Import from the explicit `/headless` subpath to use the framework-independent API without loading the default React UI.

```ts
import { createConsoleFilteringAddon } from "@moyarich/console-addon-filtering/headless";

const addon = createConsoleFilteringAddon({ initialState: { methods: ["error"] } });
addon.controller.setText("network");
```

Supply renderControls to provide your own controls; the controller works without a React panel.

Register the addon with your Console host when you need its extension contributions. Use the package root for the built-in React presentation.

## Learn more

Explore [runnable package examples](./examples) and the [Console documentation](https://moyarich.github.io/console/) for available settings and integration patterns.

Review the [changelog](./CHANGELOG.md) for changes by version and [package metadata](./package.json) for dependency requirements.

## License

MIT
