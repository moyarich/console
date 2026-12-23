# Changelog

## Unreleased

### Added

- Customize individual resize handle classes and inline styles.

## 0.4.0

### Changed

- **Breaking:** Requires `@moyarich/console-core` 0.4.x; Core 0.3.x is no longer supported.


### Breaking changes

- Diagonal resizing is now opt-in.
- Existing separator line and corner icon theme overrides require migration to the new grip styling API.
- Configured frame dimensions now include reserved resize handle space.

### Added

- Framework-independent resize controller for custom interfaces.
- Custom resize handles, accessible labels, and configurable keyboard increments.
- Customizable frame borders, grip appearance, and interaction targets.

### Changed

- Resize handles align with the frame border without covering console content.
- Custom handles no longer inherit the default grip geometry or background.

### Fixed

- Respect available parent width even when it is smaller than the configured minimum.


## 0.3.0

### Changed

- **Breaking:** Requires Node.js 22+ and `@moyarich/console-core@^0.3.0`.
- **Breaking:** Custom addon themes must use the new `--mr-console-*` property names.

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
