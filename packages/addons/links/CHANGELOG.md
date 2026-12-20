# Changelog

## 0.3.0

- Align with Console 0.3.0 and use Console Core 0.2.1; support Node.js 22 and higher.

## 0.2.0

### Changed

- Requires `@moyarich/console-core` version `0.2.x` (peer dependency `^0.2.0`); applications using `0.1.x` must upgrade the host package alongside this addon.

## 0.1.0

### Added

- Opt-in HTTP/HTTPS detection for structured and terminal output via the link-provider extension point.
- Export `detectWebLinks`, `webLinkProvider`, and `createConsoleLinksAddon`.
