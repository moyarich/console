# Changelog

## Unreleased

### Fixed

- When using `@moyarich/console-addon-filtering`, the level dropdown anchors to its trigger and flips when it would overflow the viewport, including in embedded and resizable Console panels. Update the filtering addon to receive this fix; no Console host changes are required.

## 0.3.0

### Added

- Configure maximum panel width and height, header spacing, control sizing and output density for embedded Console layouts.
- Compose a custom Console header while retaining built-in and addon-provided actions.

### Changed

- Console output fits compact, docked editor panels without a default minimum height.
- Header descriptions are hidden by default. Pass the `subtitle` prop to display one.
- **Breaking:** Replace `showHeader={false}` with `header={null}`. Omit `header` for the default, or supply custom React content.
- **Breaking:** Custom Console and addon themes must use `--mr-console-*` instead of `--console-*`.
- **Breaking:** Import shared runtime, serialization, transport and addon APIs and types from `@moyarich/console-core` rather than `@moyarich/console`. React components and hooks remain in the React package. Install Core directly if you use its APIs.
- **Breaking:** Requires Node.js 22+. Upgrade Core and any installed first-party addons to compatible `0.3.x` versions.

### Fixed

- Restore Console ref support in React 18.

## 0.2.0

### Changed

- Added public lifecycle callbacks for mount, data changes, committed mode transitions, readiness, and scoped errors.
- Adopted EventEmitter3-compatible event APIs with isolated event channels for each Console instance.
- Improved addon activation failure handling and lifecycle cleanup.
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

### Documentation

- Document opt-in large-log virtualization, output viewport behavior, addon usage, and runnable examples.
