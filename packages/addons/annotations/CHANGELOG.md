# Changelog

## 0.3.0

### Changed

- **Breaking:** Requires Node.js 22 or later; earlier Node.js versions are no longer supported.
- Upgrade `@moyarich/console-core` to `0.3.x` (peer dependency `^0.3.0`). If using the React Console, upgrade it to `0.3.x` as well.

## 0.2.0

### Changed

- Localized bookmark labels and annotation accessibility text, including Portuguese translations.
- Updated the required `@moyarich/console-core` peer dependency to `^0.2.0`.

## 0.1.0

### Added

- Attach multiple annotations to a message using stable Console message IDs without altering source messages.
- Toggle bookmarks directly from a message action.
- Display annotation and bookmark state alongside messages through decorations.
- Expose an annotation controller for host interfaces and other addons, including navigation, filtering, and export integrations.
