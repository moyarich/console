# Changelog

## 0.3.1

### Added

- Optional message retention and batched snapshot notifications through an event-backed buffer.
- Transport-independent event validation and external runtime ingestion.
- Selective subscriptions to console data snapshots with configurable equality.

### Fixed

- Reject conflicting composition contracts for the same registered extension point identifier.

- Honor explicit null postMessage sources and avoid stateful origin regex matching.
- Complete addon and resource cleanup even when a disposal callback throws.
- Prevent stale activation handles from unloading a newer activation.
- Preserve activation and cleanup errors when both fail.

## 0.3.0

### Added

- Capture console calls, create console-compatible proxies, and subscribe to console events without React.
- Receive Console events from other windows and WebSockets without React.
- Manage structured messages and terminal output in custom Console hosts.

### Changed

- Core is now the shared entry point for console runtime utilities, serialization, addon contracts, data services and copy helpers. Applications previously importing these from `@moyarich/console` should import them from Core instead.
- **Breaking:** Requires Node.js 22+.

## 0.2.0

### Changed

- Align addon lifecycle, event and service contracts with the Console host.

## 0.1.0

### Added

- Shared contracts for building Console hosts and first-party or third-party addons.
- Portable addon activation and lifecycle, service registration, and capability discovery.
- Extension points for custom message rendering, actions, decorations, processors, and host integrations.
- Shared message, output, viewport, and data-service interfaces for structured console and terminal experiences.
- Standard `terminal` mode identifier for process-output hosts and addons.
