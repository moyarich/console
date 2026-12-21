# Changelog

## 0.3.0

- Support Node.js 22 and higher; align all first-party packages on the 0.3.0 Core API.

- Own the console method registry, event emitter, runtime capture and proxy, and versioned transport adapters independently of React.

- Provide a single shared serialization and deserialization implementation for values, messages and events.

- Provide shared data controllers and clipboard/copy formatting for React and headless hosts.

- Own the shared process-output contracts and extension types used by both host and addons.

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
