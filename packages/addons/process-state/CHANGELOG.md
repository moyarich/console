# Changelog

## Unreleased

### Added

- Customize progress label and fill rendering, visibility and indeterminate width.

## 0.4.0

### Changed

- **Breaking:** Requires `@moyarich/console-core` 0.4.x; Core 0.3.x is no longer supported.


### Added

- Expose a React-free `/headless` entry point for state controllers and process-control parsing. Support custom indicators and placement.

### Changed

- The root entry preserves the existing optional React progress indicator.

## 0.3.0

### Changed

- **Breaking:** Requires Node.js 22+ and `@moyarich/console-core@^0.3.0`.
- **Breaking:** Custom addon themes must use the new `--mr-console-*` property names.

## 0.2.0

### Changed

- Localized process-state indicators for the supported Console languages, including English, Spanish, French, and Portuguese variants.
- Updated the required `@moyarich/console-core` peer dependency to `^0.2.0`.

## 0.1.0

### Added

- Track terminal progress, current directory, command lifecycle, and notifications through OSC 9;4, OSC 9;9, OSC 133, and OSC 777 sequences.
- Access parsed process state through a subscribable controller and host service without requiring xterm.js.
- Display an accessible progress strip with `createConsoleProcessStateAddon({ indicator: true })` or the standalone `ConsoleProgressIndicator`; the addon remains headless by default.
- Support OSC 9;4 progress states for clear, normal, error, indeterminate, and pause, with percentage values clamped to 0–100.

Notifications are exposed as data; they do not trigger operating-system notifications.
