# Changelog

## 0.4.0

### Added

- Expose terminal synchronization and sizing utilities through the React-free `/headless` entry point. The package still declares React as a required peer dependency for its default UI.
- Configure terminal creation options, container styling, automatic resizing and terminal readiness.
- Reuse terminal sizing and output synchronization independently of React rendering.
- Allow an application-provided output renderer instead of the built-in React xterm wrapper.

### Changed

- **Breaking:** Requires `@moyarich/console-core` 0.4.x; Core 0.3.x is no longer supported.
- The default terminal output renderer remains available.

## 0.3.0

### Changed

- **Breaking:** Requires Node.js 22+ and `@moyarich/console-core@^0.3.0`.
- Install the xterm addon without the React Console package.
- **Breaking:** Custom addon themes must use the new `--mr-console-*` property names.

## 0.2.1

### Fixed

- Fix `Named export 'Terminal' not found` when importing the addon from a Node.js ES module. The addon can be loaded from both ESM and CommonJS.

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
