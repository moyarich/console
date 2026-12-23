# Changelog

## Unreleased

### Added

- Customize annotation badge icons, count visibility and styling.

## 0.4.0

### Changed

- **Breaking:** Requires `@moyarich/console-core` 0.4.x; Core 0.3.x is no longer supported.


### Added

- Expose a React-free `/headless` entry point for annotations, bookmarks and optional declarative actions. Support custom message decorations and placement.

### Changed

- The headless entry registers no default badge or bookmark action; the React root keeps its existing defaults.

## 0.3.0

### Changed

- **Breaking:** Requires Node.js 22+ and `@moyarich/console-core@^0.3.0`.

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
