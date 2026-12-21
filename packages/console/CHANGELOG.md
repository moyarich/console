# Changelog

## 0.3.0

### Added

- Set maximum panel width and height through the new `--mr-console-panel-max-width` and `--mr-console-panel-max-height` theme properties. Together with width, height and the minimum size properties, these let embedded Console panels fit constrained editor layouts.

### Changed

- **Breaking:** Rename public theme custom properties from `--console-*` to `--mr-console-*` (for example, `--console-panel-background-color` becomes `--mr-console-panel-background-color`). Private component properties now use `--_mr-*` and are not supported theme inputs. Legacy names are not aliased. Update CSS overrides and inline style objects, including addon themes.
- Console headers no longer show mode-specific descriptive subtitles by default, leaving more space for output. Pass the `subtitle` prop explicitly to display a description; the `title` prop still controls the heading.
- Structured and terminal output can shrink into compact docked panels without the previous default minimum output heights. Set `--mr-console-panel-min-height` if an application needs a minimum panel height.
- **Breaking:** Requires Node.js 22 or later; earlier Node.js versions are no longer supported. Upgrade installed first-party addons to compatible `0.3.x` releases.

### Fixed

- Restore imperative `ConsoleHandle` ref support in React 18 through `forwardRef`, while retaining support for React 19.

### API migration

**Breaking:** The React package now exposes React-specific components, hooks and host APIs. Shared contracts and runtime utilities are available exclusively from `@moyarich/console-core`, with no compatibility re-exports from the React entry point or its utility barrel.

Install `@moyarich/console-core@^0.3.0` as a direct dependency if your application imports these APIs, and update imports as follows:

| API                                                                                                                                                            | Import from              |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `Console`, `ConsoleProps`, `ConsoleHandle`, `useConsoleMessages`, React renderer and action types                                                              | `@moyarich/console`      |
| `createConsoleAddonManager`, `createConsoleExtensionRegistry`, `CONSOLE_ADDON_API_VERSION`, `consoleExtensionPoints`, `consoleCapabilities`, `consoleServices` | `@moyarich/console-core` |
| `captureConsole`, `createConsoleProxy`, `createConsoleEventEmitter`, `CONSOLE_METHODS`                                                                         | `@moyarich/console-core` |
| `serializeConsoleValue`, `deserializeConsoleValue`, message and event serialization                                                                            | `@moyarich/console-core` |
| `listenForConsolePostMessages`, `listenForConsoleWebSocket`, transport envelope types and constants                                                            | `@moyarich/console-core` |
| `createConsoleDataController`, `ConsoleMessageData`, `ConsoleStdoutEntry`, shared addon, link, viewport and process-output contracts                           | `@moyarich/console-core` |
| `formatConsoleObjectForCopy`, `normalizeConsoleValue`, `writeClipboardText`                                                                                    | `@moyarich/console-core` |

## 0.2.0

### Changed

- Added public lifecycle callbacks for mount, data changes, committed mode transitions, readiness, and scoped errors.
- Adopted EventEmitter3-compatible event APIs with isolated event channels for each Console instance.
- Improved addon activation failure handling and lifecycle cleanup, with Storybook regression coverage.
- Support responsive wrapping and scrolling in structured and terminal output.
- Localize built-in Console controls and let applications switch between supported languages or supply custom translations.

## 0.1.0

### Added

- React Console views for structured browser-style logging and sequential terminal stdout/stderr.
- Inspectable JavaScript values and support for formatted console messages.
- ANSI-aware terminal rendering with process-control output, links, and structured values.
- Capture existing console calls or create independent console-compatible producers.
- Message management, transport, and serialization tools for embedded developer experiences, including iframe and WebSocket integrations.
- Extensible rendering, links, actions, and utility APIs for application-owned Console interfaces.

### Release preparation

- Document opt-in large-log virtualization, output viewport behavior, package add-ons, and the embedded playground's runnable examples.
- Maintain compatibility between the React Console package and its independently released core SDK and addons.
