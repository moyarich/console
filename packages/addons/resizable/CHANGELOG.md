# Changelog

## 0.3.0

### Changed

- **Breaking:** Requires Node.js 22 or later; earlier Node.js versions are no longer supported.
- Upgrade `@moyarich/console-core` to `0.3.x` (peer dependency `^0.3.0`). If using the React Console, upgrade it to `0.3.x` as well.
- **Breaking:** Rename custom resize-handle theme properties from `--console-resize-*` to `--mr-console-resize-*`, including separator and grip colors. Update inherited Console panel theme properties to `--mr-console-*` as well.

## 0.2.0

### Changed

- Localized the resize controls, including Portuguese translations.
- Updated the required peer dependency range for `@moyarich/console-core` from `^0.1.0` to `^0.2.0`.

## 0.1.0

### Added

- Resize a Console frame by dragging horizontal, vertical, or corner handles.
- Configure horizontal, vertical, both-axis, block-axis, or inline-axis resizing.
- Set initial frame dimensions, minimum and maximum sizes, and the edges used by resize handles.
- Keep horizontal resizing within the available parent width.
- Customize frame classes and styles and receive size updates through an optional resize callback.
