# Changelog

## Unreleased

### Added

- Expose public CSS sizing, typography, spacing, and search navigation and option theme inputs with component-private aliases; document the defaults and responsive customization.

### Fixed

- Align search controls with the filter bar and remove redundant addon padding; expose control size, gap and padding theme inputs.

## 0.3.0

### Changed

- **Breaking:** Requires Node.js 22+ and `@moyarich/console-core@^0.3.0`.
- **Breaking:** Custom addon themes must use the new `--mr-console-*` property names.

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
