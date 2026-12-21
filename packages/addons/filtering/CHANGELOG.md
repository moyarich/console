# Changelog

## 0.3.0

### Changed

- **Breaking:** Requires Node.js 22 or later; earlier Node.js versions are no longer supported.
- Upgrade `@moyarich/console-core` to `0.3.x` (peer dependency `^0.3.0`). If using the React Console, upgrade it to `0.3.x` as well.
- **Breaking:** Rename custom filter-control theme properties from `--console-filtering-*` to `--mr-console-filtering-*`, for example `--mr-console-filtering-accent-color`. Update inherited Console theme properties to the new `--mr-console-*` namespace as well.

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
