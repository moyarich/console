# Changelog

## Unreleased

### Added

- Expose a reusable metadata entry with custom source and timestamp renderers and styling.

## 0.4.0

### Changed

- **Breaking:** Requires `@moyarich/console-core` 0.4.x; Core 0.3.x is no longer supported.


### Added

- Expose metadata formatting and a renderer-injected addon through `/headless`, independently of the default React entry wrapper.

### Changed

- Pass a `render(labels, context)` callback to use a custom wrapper while keeping the existing formatting logic.

## 0.3.0

### Changed

- **Breaking:** Requires Node.js 22+ and `@moyarich/console-core@^0.3.0`.
- **Breaking:** Custom addon themes must use the new `--mr-console-*` property names.

## 0.2.0

### Changed

- Format absolute and relative timestamps for a supplied locale using `Intl.RelativeTimeFormat` and `Date#toLocaleString`; support English, Spanish, French, Brazilian Portuguese, and European Portuguese through the `locale` option.
- Preserve the custom `formatTimestamp` override for applications that need their own timestamp presentation.
- Requires `@moyarich/console-core` version `0.2.x` (peer dependency `^0.2.0`); applications using `0.1.x` must upgrade the host package alongside this addon.

## 0.1.0

### Added

- Removable timestamp and source labels for structured and terminal/process output.
- Independent controls, absolute/relative timestamp modes and custom formatter.
- Missing metadata fallback without mutating the original entries.
