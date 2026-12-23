# Changelog

## 0.4.0

### Added

- Expose resize direction and size-clamping helpers through `/headless`, export the default frame component, and accept a custom frame renderer.

### Changed

- Make resize grip rendering, handle labels, and keyboard increments configurable; expose additional grip geometry through public CSS properties.
- The default React frame remains available and owns no console message state.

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
