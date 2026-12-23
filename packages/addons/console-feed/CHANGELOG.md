# Changelog

## Unreleased

- Expose a React-free formatter through the headless package entrypoint.

### Added

- Customize feed entries, severity labels, values, styling and indentation.

## 0.4.0

### Changed

- **Breaking:** Requires `@moyarich/console-core` 0.4.x; Core 0.3.x is no longer supported.


### Added

- Allow an application-provided output renderer instead of the built-in React feed.

### Changed

- The default structured feed renderer remains available.

## 0.3.0

### Changed

- **Breaking:** Requires Node.js 22+ and `@moyarich/console-core@^0.3.0`.
- **Breaking:** Custom addon themes must use the new `--mr-console-*` property names.

## 0.2.1

### Changed

- Install the addon without the React Console package.

## 0.2.0

### Changed

- Localized feed severity labels and related controls, including Portuguese translations.
- Updated the required peer dependency range for `@moyarich/console-core` and `@moyarich/console` from `^0.1.0` to `^0.2.0`.

## 0.1.0

### Added

- Optional feed-style structured output renderer using the existing output-renderer extension point.
- Severity labeling and accessible message text, while retaining source messages without modification.
