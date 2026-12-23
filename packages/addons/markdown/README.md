# @moyarich/console-addon-markdown

Render Markdown in Console values. Render detected GitHub Flavored Markdown inside structured messages; ordinary strings remain plain text.

[Documentation and live examples](https://moyarich.github.io/console/)

## Install

```bash
npm install @moyarich/console @moyarich/console-addon-markdown react @mdx-js/react
```

Configure the `@moyarich` scope and authenticate with GitHub Packages as described in the [installation guide](../../../README.md#installation).

Requires Node.js 22+ and `@moyarich/console-core@^0.3.0`. The default React UI requires React 18+ and @mdx-js/react 3.1.1 or compatible.

## Quick start

```tsx
import { Console } from "@moyarich/console";
import { createConsoleMarkdownAddon } from "@moyarich/console-addon-markdown";

const addons = [createConsoleMarkdownAddon()];

// Pass your application's structured messages to Console.
<Console messages={messages} addons={addons} />;
```

## Features and customization

Render GitHub Flavored Markdown with syntax highlighting, tables, and links. Customize Markdown elements with MDX component mappings, or use `/headless` with your own renderer. The addon does not evaluate JSX.

## Learn more

Explore [runnable package examples](./examples) and the [Console documentation](https://moyarich.github.io/console/) for available settings and integration patterns.

Review the [changelog](./CHANGELOG.md) for changes by version and [package metadata](./package.json) for dependency requirements.

## License

MIT
