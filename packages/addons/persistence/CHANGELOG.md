# Changelog

## Unreleased

### Changed

- **Breaking:** Requires `@moyarich/console-core` 0.4.x; Core 0.3.x is no longer supported.

## 0.3.0

### Changed

- **Breaking:** Requires Node.js 22+ and `@moyarich/console-core@^0.3.0`.

## 0.2.0

### Added

- Save Console output through memory, WritableStream, local file, and SQLite persistence adapters.

### Fixed

- Prevent concurrent persistence flushes from interrupting ongoing writes.
- Keep persistence data notifications isolated to each Console instance.

### Changed

- Requires `@moyarich/console-core@^0.2.0`; upgrade the host and directly installed core SDK from 0.1.x alongside this addon.

## 0.1.0

### Added

- Destination-agnostic persistence adapters for Console messages and event-driven host integrations.
