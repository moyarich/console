# Changelog

## 0.3.0

### Changed

- **Breaking:** Requires Node.js 22 or later; earlier Node.js versions are no longer supported.
- Upgrade `@moyarich/console-core` to `0.3.x` (peer dependency `^0.3.0`). If using the React Console, upgrade it to `0.3.x` as well.
- **Breaking:** Rename custom search-control and match-highlight theme properties from `--console-search-*` to `--mr-console-search-*`, including background, focus, and active-match colors. Update inherited Console theme properties to the new namespace as well.

## 0.2.0

### Changed

- Localized search controls for finding and moving between matches, including Portuguese translations.
- Updated the required peer dependency range for `@moyarich/console-core` from `^0.1.0` to `^0.2.0`.

## 0.1.0

### Added

- Search Console output through a headless, observable controller and optional built-in controls.
- Find text matches with configurable case sensitivity, whole-word matching, and regular expressions.
- Navigate forward and backward between matches, including repeated occurrences within an entry.
- Highlight matches inline and expose search state through a registered service.
