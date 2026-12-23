# Changelog

## 0.4.0

### Added

- Export `createConsoleResizeController` from `/headless` with observable state, drag lifecycle, keyboard resizing, and host-measured constraints. The React frame delegates resize calculations and state to the same controller.
- Export framework-independent `resolveConsoleResizeAxes` and `clampConsoleResizeSize` helpers through `/headless`.
- Export `ResizableConsoleFrame` and support `renderFrame` for application-owned frame presentation.
- Add `renderHandle({ axis, active })` to replace the default grip content without reimplementing pointer or keyboard interactions.
- Add `handleLabels` to override accessible handle names and tooltips by axis.
- Add `keyboardStep` and `keyboardShiftStep` to configure keyboard resize increments (defaults: 10 and 50 pixels).
- Add public CSS custom properties for resize handle presentation:
  - `--mr-console-resize-grip-inline-size` and `--mr-console-resize-grip-block-size`
  - `--mr-console-resize-line-length` and `--mr-console-resize-line-thickness`
  - `--mr-console-resize-corner-radius` and `--mr-console-resize-corner-offset`
  - `--mr-console-resize-grip-opacity`

### Changed

- Replace icon grips with CSS-only border-centered pills and separate 16px drag targets. Use one inset perimeter and class-based selectors. The diagonal corner grip is opt-in via `showCornerHandle`; custom handle rendering remains supported.
- Give the resizable frame a single rounded perimeter border and shared background, remove the nested console panel perimeter, and show separator lines only during interaction. Expose frame border, radius and background theme properties.
- Join resize separator centerlines at the corner and remove the floating corner border and background. Keep the diagonal grip and keyboard focus inside the resize gutter.
- Reserve resize gutters outside the content viewport on enabled edges, preventing handles from covering code or scrollbars. Use compact border-integrated grips and constrain the corner target to the gutter.
- Use compact, bordered resize grips with visible resting states, larger in-frame drag targets, and keyboard focus outlines. Keep corner handles inside the frame by default to avoid clipping.
- Add public edge inset and focus outline/offset theme properties.
- Resolve the new public theme properties through component-private `--_mr-*` variables with customizable default grip geometry and appearance.
- Keep the default React frame available without making it responsible for console message state.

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
