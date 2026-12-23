# Changelog

## Unreleased

### Added

- Customize Markdown component mappings, container styling and code highlighting.

## 0.4.0

### Changed

- **Breaking:** Requires `@moyarich/console-core` 0.4.x; Core 0.3.x is no longer supported.


### Added

- Expose Markdown detection and a custom-renderer addon through `/headless`, without importing React or MDX UI.

### Changed

- **Breaking:** `@mdx-js/react` is now an optional peer dependency. Install it alongside React when using the default React Markdown renderer. Custom headless renderers need neither.

## 0.3.0

### Changed

- **Breaking:** Requires Node.js 22+ and `@moyarich/console-core@^0.3.0`.

### Fixed

- Fix `ReferenceError: document is not defined` when importing the addon in Node.js or server-rendered React applications.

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
