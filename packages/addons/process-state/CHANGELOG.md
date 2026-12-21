# Changelog

## 0.3.0

### Changed

- **Breaking:** Requires Node.js 22 or later; earlier Node.js versions are no longer supported.
- Upgrade `@moyarich/console-core` to `0.3.x` (peer dependency `^0.3.0`). If using the React Console, upgrade it to `0.3.x` as well.
- **Breaking:** Rename custom progress indicator theme properties from `--console-progress-*` to `--mr-console-progress-*`, including the progress color, track, label, spacing, and error/paused colors. Update inherited accent overrides to `--mr-console-color-accent`.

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
