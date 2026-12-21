# Changelog

## 0.3.0

- Support Node.js 22 and higher; align all first-party packages on the 0.3.0 Core API.

- **Breaking:** Import addon manager and registry factories, and the addon API version, directly from `@moyarich/console-core`.

- **Breaking:** Import serialization helpers and options from `@moyarich/console-core`; the React entry point no longer re-exports them.

- **Breaking:** Import runtime capture, console proxies, event emitters, transport adapters, and their options directly from `@moyarich/console-core`. The React package and its utility barrel no longer re-export these APIs.

- **Breaking:** Import the method registry, data and viewport contracts, object-copy formatting, and clipboard helpers directly from `@moyarich/console-core`.

- **Breaking:** Import shared message, addon, link, action-context and process-output contracts, extension tokens, capabilities and services directly from `@moyarich/console-core`. React-specific renderer and action types remain available from `@moyarich/console`.

- Expose maximum panel width and height as theme custom properties.

- **Breaking:** Rename public CSS custom properties to `--mr-console-*` and private properties to `--_mr-console-*`. No legacy aliases are provided.
- Remove default minimum output heights for docked editor layouts and support React 18 refs through `forwardRef`.

- Remove default descriptive subtitles; consolidate serialization in console-core.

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
