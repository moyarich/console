# Changelog

## Unreleased

### Added

- Customize search icons, control styling, match counter visibility and search options.

## 0.4.0

### Changed

- **Breaking:** Requires `@moyarich/console-core` 0.4.x; Core 0.3.x is no longer supported.


### Added

- Use a React-free `/headless` entry point for matching, navigation, inline highlight ranges and controller state. Custom panel and badge renderers, placement and keyboard shortcuts are independently configurable.

### Changed

- The package root still supplies the default controls and badges; use `controls: false` and `decoration: false` to disable them, or import `@moyarich/console-addon-search/headless` to avoid React and CSS entirely.

### Fixed

- Evaluate a query configured before addon activation, and start reverse navigation at the final match when no match is active.

## 0.3.1

### Added

- Expose public CSS sizing, typography, spacing, search navigation, and option theme inputs with component-private aliases; document the defaults and responsive customization.

### Fixed

- Align search controls with the filter bar and remove redundant addon padding.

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
