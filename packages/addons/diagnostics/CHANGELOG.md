# Changelog

## Unreleased

### Changed

- **Breaking:** Requires `@moyarich/console-core` 0.4.x; Core 0.3.x is no longer supported.

## 0.3.0

### Changed

- **Breaking:** Requires Node.js 22+ and `@moyarich/console-core@^0.3.0`.

## 0.2.0

### Changed

- Localized diagnostics controls and report interface labels, including Portuguese translations.
- Updated the required peer dependency range for `@moyarich/console-core` from `^0.1.0` to `^0.2.0`.

## 0.1.0

### Added

- Inspect structured console messages and terminal-output processing through JSON diagnostic reports.
- Compare all retained entries with currently visible entries, including their respective counts.
- For terminal output, include raw input and normalized and processed output so transformations can be inspected.
- Capture message details, stream metadata, and serializable structured values in diagnostic reports.
- Copy or download reports as JSON using configurable panel and context actions.
