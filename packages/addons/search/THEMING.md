# Theme and sizing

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
