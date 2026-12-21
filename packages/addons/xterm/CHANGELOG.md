# Changelog

## 0.3.0

### Changed

- **Breaking:** Requires Node.js 22 or later; earlier Node.js versions are no longer supported.
- Upgrade `@moyarich/console-core` to `0.3.x` (peer dependency `^0.3.0`). If using the React Console, upgrade it to `0.3.x` as well.
- The addon no longer requires the React Console package as a peer dependency; it uses terminal entry types from `@moyarich/console-core`.
- **Breaking:** Rename terminal background and padding overrides to `--mr-console-xterm-background` and `--mr-console-xterm-padding`.

## 0.2.1

### Fixed

- Fix `Named export 'Terminal' not found` when importing the addon from a Node.js ES module. Bundle the xterm.js terminal implementation so both ESM imports and CommonJS consumers can load the addon without relying on named exports from xterm.js's CommonJS entry point.

## 0.2.0

### Changed

- Localized xterm.js addon interface text and controls, including Portuguese translations.
- Updated the required peer dependency range for `@moyarich/console-core` and `@moyarich/console` from `^0.1.0` to `^0.2.0`.

## 0.1.0

### Added

- Use xterm.js as an optional terminal renderer, including ANSI/VT escape handling and terminal text selection.
- Stream append-only output efficiently, replay content when the source is replaced, and dispose terminal resources on unmount.
- Keep Console's built-in output renderer available when the addon is not installed.

### Fixed

- Prevent the outer Console surface from expanding or scrolling unexpectedly as xterm output grows.
- Fit terminal columns and rows to the available panel dimensions as the container resizes.
