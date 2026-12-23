# Changelog

## Unreleased

### Added

- Configure text, method, source and reset control visibility independently.

## 0.4.0

### Changed

- **Breaking:** Requires `@moyarich/console-core` 0.4.x; Core 0.3.x is no longer supported.


### Added

- Expose a React-free `/headless` entry point for filter state, predicates and controller lifecycle. Support custom panel renderers and placement.

### Changed

- The root entry continues to provide the optional React filtering interface.

## 0.3.1

### Added

- Expose public CSS sizing, typography, spacing, and level-popover theme inputs with component-private aliases; document the defaults and responsive customization.

### Fixed

- Match the compact Console control size, reduce filter-bar padding, and wrap filter controls only when the available width requires it.
- Opt level popovers into their native invoker anchor and allow the browser to choose a viewport-safe placement. Keep the native centered popover fallback for browsers without CSS anchor positioning.

## 0.3.0

### Changed

- **Breaking:** Requires Node.js 22+ and `@moyarich/console-core@^0.3.0`.
- **Breaking:** Custom addon themes must use the new `--mr-console-*` property names.

## 0.2.0

### Changed

- Localized the built-in filtering controls for message level, source, and text, including Portuguese translations.
- Updated the required peer dependency range for `@moyarich/console-core` from `^0.1.0` to `^0.2.0`.

## 0.1.0

### Added

- Filter console messages by method, source, and case-insensitive text search.
- Search message values, methods, and sources, including searchable text contributed by extensions.
- Use ready-made filtering controls or a headless controller for custom host interfaces.
- Enable or disable individual methods, select sources, reset filters, and observe filtering state changes.
- Discover source choices from retained messages when explicit source options are not supplied.
