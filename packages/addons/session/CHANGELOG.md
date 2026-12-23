# Changelog

## Unreleased

### Changed

- **Breaking:** Requires `@moyarich/console-core` 0.4.x; Core 0.3.x is no longer supported.

## 0.3.0

### Changed

- **Breaking:** Requires Node.js 22+ and `@moyarich/console-core@^0.3.0`.

## 0.2.1

### Changed

- Save and restore sessions without installing the React Console package.

## 0.2.0

### Changed

- Requires `@moyarich/console` version `0.2.x` (peer dependency `^0.2.0`); applications using `0.1.x` must upgrade the host package alongside this addon.

## 0.1.0

### Added

- Create, serialize, parse, and restore versioned Console sessions for structured messages and terminal output.
- Preserve dropped-history counts in session snapshots.

### Fixed

- Preserve JSON-safe rich terminal metadata when saving and restoring sessions, including cyclic values.
- Reject malformed terminal metadata instead of accepting invalid snapshots.
