# Changelog

## 0.3.0

### Changed

- **Breaking:** Requires Node.js 22 or later; earlier Node.js versions are no longer supported.
- Upgrade `@moyarich/console-core` to `0.3.x` (peer dependency `^0.3.0`). If using the React Console, upgrade it to `0.3.x` as well.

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
