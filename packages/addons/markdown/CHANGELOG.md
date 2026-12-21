# Changelog

## 0.3.0

### Changed

- **Breaking:** Requires Node.js 22 or later; earlier Node.js versions are no longer supported.
- Upgrade `@moyarich/console-core` to `0.3.x` (peer dependency `^0.3.0`). If using the React Console, upgrade it to `0.3.x` as well.
- **Breaking:** Update custom Console font and accent overrides to `--mr-console-font-family` and `--mr-console-accent-color` to retain Markdown typography and task-list styling. Markdown's internal styling variables are private and are not supported customization points.

## 0.2.1

### Fixed

- Fix `ReferenceError: document is not defined` when importing the addon in Node.js or server-rendered React applications. Markdown parsing now uses a DOM-independent HTML entity decoder while retaining browser-compatible dependencies.

## 0.2.0

### Added

- Render GitHub Flavored Markdown with headings, task lists, blockquotes, links, code fences, and tables while preserving plain-text output for ordinary messages.
- Highlight fenced code using Shiki, with a plain-text fallback for unsupported languages and theme-aware contrast.
- Support MDXProvider component overrides and sanitize rendered links.

### Fixed

- Preserve fenced-code whitespace, highlighted line breaks, and horizontally scrollable tables in narrow consoles.

### Changed

- Requires `@moyarich/console-core@^0.2.0`; upgrade the host and directly installed core SDK from 0.1.x alongside this addon.

## 0.1.0

### Added

- Automatically recognize Markdown content in Console string values.
- Render recognized content as GitHub Flavored Markdown in structured console messages.
- Leave plain text, ordinary multiline logs, and standalone URLs on the normal text-rendering path.
- Integrate Markdown rendering through the Console value-renderer extension point.
