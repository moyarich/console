# Changelog

## 0.3.0

### Changed

- **Breaking:** Requires Node.js 22 or later; earlier Node.js versions are no longer supported.
- Upgrade `@moyarich/console-core` to `0.3.x` (peer dependency `^0.3.0`). If using the React Console, upgrade it to `0.3.x` as well.
- The addon no longer requires the React Console package as a peer dependency. It uses the shared message contracts from `@moyarich/console-core`.
- **Breaking:** Rename custom feed theme properties from `--console-feed-*` to `--mr-console-feed-*`, for example `--mr-console-feed-background-color`.

## 0.2.1

### Changed

- Use `@moyarich/console-core` directly instead of depending on the React Console package.

## 0.2.0

### Changed

- Localized feed severity labels and related controls, including Portuguese translations.
- Updated the required peer dependency range for `@moyarich/console-core` and `@moyarich/console` from `^0.1.0` to `^0.2.0`.

## 0.1.0

### Added

- Optional feed-style structured output renderer using the existing output-renderer extension point.
- Severity labeling and accessible message text, while retaining source messages without modification.
