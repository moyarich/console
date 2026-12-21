# Changelog

## 0.3.0

### Changed

- **Breaking:** Requires Node.js 22 or later; earlier Node.js versions are no longer supported.
- Upgrade `@moyarich/console-core` to `0.3.x` (peer dependency `^0.3.0`). If using the React Console, upgrade it to `0.3.x` as well.
- Session creation and restoration no longer require the React Console package. The addon uses shared Core services and serialization, so applications can work with session data without importing the React host.

## 0.2.1

### Changed

- Use `@moyarich/console-core` services and serialization directly instead of depending on the React Console package.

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
