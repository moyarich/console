# Changelog

## 0.3.0

### Added

- Capture native console calls with `captureConsole`, create independent console-compatible producers with `createConsoleProxy`, and subscribe to emitted messages with `createConsoleEventEmitter` directly from Core, without importing React.
- Receive versioned Console events over iframe/window messaging or WebSockets using `listenForConsolePostMessages` and `listenForConsoleWebSocket`.
- Use `createConsoleDataController` for shared structured-message and terminal-output data management in custom hosts, including headless integrations.
- Discover supported console methods and their message mappings through `CONSOLE_METHOD_REGISTRY` and the associated method helpers.

### Changed

- Core is now the public entry point for serialization and deserialization of values, messages and events, including configuration through `SerializeConsoleValueOptions`. Use the same helpers when saving sessions, transporting events or exchanging data between hosts.
- Import shared addon, extension, capability, service, message, viewport, link, action-context and process-output contracts from Core. React-specific rendering and host APIs remain in `@moyarich/console`.
- Import `formatConsoleObjectForCopy`, `normalizeConsoleValue` and `writeClipboardText` from Core instead of the React package; clipboard access still requires a suitable runtime environment.
- **Breaking:** Requires Node.js 22 or later; earlier Node.js versions are no longer supported. Upgrade Core, the React host (if used) and installed first-party addons to compatible `0.3.x` releases.

## 0.2.0

### Changed

- Aligned addon lifecycle, event, and service contracts with Console's EventEmitter3-based notifications.
- Expanded integration coverage for addon activation, readiness, cleanup, and error isolation.

## 0.1.0

### Added

- Shared contracts for building Console hosts and first-party or third-party addons.
- Portable addon activation and lifecycle, service registration, and capability discovery.
- Extension points for custom message rendering, actions, decorations, processors, and host integrations.
- Shared message, output, viewport, and data-service interfaces for structured console and terminal experiences.
- Standard `terminal` mode identifier for process-output hosts and addons.

### Release preparation

- Verify core addon contracts and package dependency versions for independent multi-package publishing.
- Document the separation between package-specific GitHub releases and registry publication.
