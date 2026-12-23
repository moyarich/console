# @moyarich/console-addon-search

Search and highlight output. Find text matches, move between occurrences, and use optional controls and an observable controller.

[Documentation and live examples](https://moyarich.github.io/console/)

## Install

```bash
npm install @moyarich/console @moyarich/console-addon-search react
```

Configure the `@moyarich` scope and authenticate with GitHub Packages as described in the [installation guide](../../../README.md#installation).

Required peer dependencies: `@moyarich/console-core@^0.3.0`, `react@>=18`. Requires Node.js 22 or later.

## Quick start

```tsx
import { Console } from "@moyarich/console";
import { createConsoleSearchAddon } from "@moyarich/console-addon-search";

const addons = [createConsoleSearchAddon()];

// Pass your application's structured messages to Console.
<Console messages={messages} addons={addons} />;
```

The addon is optional and can be combined with other Console addons. The host application remains responsible for supplying and retaining messages.

## Theme and sizing

Set public `--mr-console-search-*` properties on the Console, a surrounding theme container, or the addon control root. Private `--_mr-console-search-*` aliases resolve defaults inside the component; do not set private aliases directly. Control sizing inherits `--mr-console-panel-control-size` unless the addon overrides it. The controls wrap to fit their container by default.

```css
.my-console {
  --mr-console-search-control-size: 40px;
  --mr-console-search-max-width: 32rem;
  --mr-console-search-gap: 8px;
  --mr-console-search-button-size: 30px;
  --mr-console-search-icon-size: 18px;
  --mr-console-search-checkbox-size: 16px;
}
```

| Public sizing property                           | Default                                                        |
| ------------------------------------------------ | -------------------------------------------------------------- |
| `--mr-console-search-control-size`               | `var(--mr-console-panel-control-size, 34px)`                   |
| `--mr-console-search-gap`                        | `6px`                                                          |
| `--mr-console-search-padding`                    | `0`                                                            |
| `--mr-console-search-width`                      | `auto`                                                         |
| `--mr-console-search-min-width`                  | `0`                                                            |
| `--mr-console-search-max-width`                  | `100%`                                                         |
| `--mr-console-search-height`                     | `auto`                                                         |
| `--mr-console-search-min-height`                 | `0`                                                            |
| `--mr-console-search-max-height`                 | `none`                                                         |
| `--mr-console-search-overflow`                   | `visible`                                                      |
| `--mr-console-search-flex-basis`                 | `22rem`                                                        |
| `--mr-console-search-font-size`                  | `12px`                                                         |
| `--mr-console-search-font-weight`                | `400`                                                          |
| `--mr-console-search-line-height`                | `1.4`                                                          |
| `--mr-console-search-font-family`                | `ui-sans-serif, system-ui, sans-serif`                         |
| `--mr-console-search-row-min-height`             | `var(--mr-console-search-control-size)`                        |
| `--mr-console-search-row-gap`                    | `4px`                                                          |
| `--mr-console-search-row-padding-inline-end`     | `4px`                                                          |
| `--mr-console-search-row-radius`                 | `8px`                                                          |
| `--mr-console-search-row-border-width`           | `1px`                                                          |
| `--mr-console-search-row-wrap`                   | `nowrap`                                                       |
| `--mr-console-search-field-gap`                  | `8px`                                                          |
| `--mr-console-search-field-basis`                | `0%`                                                           |
| `--mr-console-search-field-min-width`            | `0`                                                            |
| `--mr-console-search-field-padding-inline-start` | `10px`                                                         |
| `--mr-console-search-icon-size`                  | `16px`                                                         |
| `--mr-console-search-input-padding`              | `4px 0`                                                        |
| `--mr-console-search-button-size`                | `max(24px, calc(var(--mr-console-search-control-size) - 6px))` |
| `--mr-console-search-button-padding`             | `0`                                                            |
| `--mr-console-search-button-radius`              | `5px`                                                          |
| `--mr-console-search-button-font-size`           | `16px`                                                         |
| `--mr-console-search-status-max-width`           | `10rem`                                                        |
| `--mr-console-search-status-font-size`           | `11px`                                                         |
| `--mr-console-search-options-wrap`               | `wrap`                                                         |
| `--mr-console-search-options-row-gap`            | `var(--mr-console-search-gap)`                                 |
| `--mr-console-search-options-column-gap`         | `12px`                                                         |
| `--mr-console-search-option-gap`                 | `5px`                                                          |
| `--mr-console-search-checkbox-size`              | `13px`                                                         |
| `--mr-console-search-checkbox-margin`            | `0`                                                            |
| `--mr-console-search-focus-ring-size`            | `2px`                                                          |
| `--mr-console-search-focus-outline-width`        | `2px`                                                          |
| `--mr-console-search-focus-outline-offset`       | `2px`                                                          |
| `--mr-console-search-error-color`                | `var(--mr-console-error-color, light-dark(#b42318, #fda4af))`  |

Defaults that refer to another theme property follow the resolved value of that property. Existing color theme inputs remain available.

## Custom presentation

Use a React-free `/headless` entry point for matching, navigation, inline highlight ranges and controller state. Custom panel and badge renderers, placement and keyboard shortcuts are independently configurable.

The package root still supplies the default controls and badges; use `controls: false` and `decoration: false` to disable them, or import `@moyarich/console-addon-search/headless` to avoid React and CSS entirely.

## Headless usage (0.4.0+)

Import from the explicit `/headless` subpath to use the framework-independent API without loading the default React UI.

```ts
import { createConsoleSearchAddon } from "@moyarich/console-addon-search/headless";

const addon = createConsoleSearchAddon();
addon.controller.setQuery("error");
// After activation, navigate matches with addon.controller.next().
```

Supply renderControls or renderDecoration for custom UI. Search uses the active host's data.

Register the addon with your Console host when you need its extension contributions. Use the package root for the built-in React presentation.

## Learn more

Explore [runnable package examples](./examples) and the [Console documentation](https://moyarich.github.io/console/) for available settings and integration patterns.

Review the [changelog](./CHANGELOG.md) for changes by version and [package metadata](./package.json) for dependency requirements.

## License

MIT
