# Changelog

## Unreleased

### Added

- Customize selection indicator icons and styling.

## 0.4.0

### Changed

- **Breaking:** Requires `@moyarich/console-core` 0.4.x; Core 0.3.x is no longer supported.


### Added

- Expose a React-free `/headless` entry point for message selection, visible ranges and optional declarative actions. Support custom message decorations and placement.

### Changed

- The headless entry registers no default selection UI or action; the React root keeps its existing defaults.

## 0.3.0

### Changed

- **Breaking:** Requires Node.js 22+ and `@moyarich/console-core@^0.3.0`.

## 0.2.0

### Changed

- Localized message-selection actions and controls, including Portuguese translations.
- Updated the required peer dependency range for `@moyarich/console-core` from `^0.1.0` to `^0.2.0`.

## 0.1.0

### Added

- Select structured console messages and terminal entries using stable message IDs.
- Support single, additive, and toggle selection, plus clearing and replacing selected IDs.
- Select a contiguous range of currently visible messages between two IDs.
- Retrieve the visible subset of selected entries for host integrations.
- Show selected-message indicators and provide a toggle-selection message action, with options to disable either contribution.
- Access and observe selection state through a headless controller.
