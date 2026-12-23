# Changelog

## 0.4.0

### Added

- Export the framework-independent `createConsoleResizeController`, axis resolution and size clamping from `/headless`.
- Provide observable resize state, drag lifecycle, keyboard resizing, programmatic resizing and host-measured constraints.
- Export `ResizableConsoleFrame` and support custom `renderFrame`, `renderHandle`, accessible handle labels and keyboard increments.
- Add public frame border, radius, background, grip geometry, drag target, edge inset and focus theme properties.
- Document the controller with a runnable custom UI and editable CSS.

### Breaking changes

- The diagonal corner handle is now opt-in; set `showCornerHandle: true` to restore it.
- Replace separator line length and thickness tokens with `--mr-console-resize-grip-block-size` and `--mr-console-resize-grip-inline-size`. Use `renderHandle` for custom corner icons.
- Frame dimensions include reserved handle gutters; use the frame border and radius tokens to style the single perimeter.

### Changed

- Render custom `renderHandle` content directly inside the accessible interaction target, without the default pill wrapper, geometry, background or clipping. Preserve keyboard focus indication for custom handles.
- Delegate resize state and calculations in the React frame to the headless controller; keep DOM measurement, pointer capture and presentation in the host.
- Use a single perimeter with CSS-only pill grips centered on the border and reserved drag gutters.
- Use class-based selectors and public `--mr-*` / private `--_mr-*` CSS properties.
- Respect parent widths smaller than the configured minimum.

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
