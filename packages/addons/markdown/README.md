# @moyarich/console-addon-markdown

Render Markdown in Console values. Render detected GitHub Flavored Markdown inside structured messages; ordinary strings remain plain text.

[Documentation and live examples](https://moyarich.github.io/console/)

## Install

```bash
npm install @moyarich/console @moyarich/console-addon-markdown react @mdx-js/react
```

Configure the `@moyarich` scope and authenticate with GitHub Packages as described in the [installation guide](../../../README.md#installation).

Required peer dependencies: `@moyarich/console-core@^0.3.0`, `react@>=18`, `@mdx-js/react@^3.1.1` (for the default React renderer).

## Quick start

```tsx
import { Console } from "@moyarich/console";
import { createConsoleMarkdownAddon } from "@moyarich/console-addon-markdown";

const addons = [createConsoleMarkdownAddon()];

// Pass your application's structured messages to Console.
<Console messages={messages} addons={addons} />;
```

## Rendering behavior

The addon automatically detects GitHub Flavored Markdown in string values. Plain strings and bare URLs retain their normal console presentation.

Markdown includes headings, lists, task lists, blockquotes, links, fenced code blocks, and tables. Fenced code blocks display their declared language, preserve whitespace, and scroll horizontally when needed. Tables also scroll horizontally rather than stretching the console.

Styles inherit the console font and foreground color, use relative contrast-aware surfaces and borders, and honor keyboard focus and forced-color modes. Fenced code blocks use Shiki syntax highlighting for supported languages. Languages that are not recognized render as plain text; highlighting loads asynchronously and does not block the initial Markdown display.

The addon renders Markdown within the React console UI. It does **not** turn a native terminal process into a Glow-like CLI renderer.

The addon is optional and can be combined with other Console addons. The host application remains responsible for supplying and retaining messages.

## MDX component overrides

The renderer reads component mappings from `@mdx-js/react` through `useMDXComponents()`. Use `MDXProvider` around the console to customize standard Markdown elements. A custom `code` component replaces the default Shiki renderer; without one, Shiki handles fenced code blocks automatically. Links retain the addon's URL-safety checks.

```tsx
import { MDXProvider } from "@mdx-js/react";

<MDXProvider
  components={{ h2: (props) => <h2 {...props} className="my-heading" /> }}
>
  <Console messages={messages} addons={addons} />
</MDXProvider>;
```

This is a **GFM Markdown renderer** using MDX's React component mapping, not an MDX evaluator. It does not execute arbitrary JSX in console messages.

## Custom presentation

Expose Markdown detection and a custom-renderer addon through `/headless`, without importing React or MDX UI.

**Breaking:** `@mdx-js/react` is now an optional peer dependency. Install it alongside React when using the default React Markdown renderer. Custom headless renderers need neither.

## Headless usage (0.4.0+)

Import from the explicit `/headless` subpath to use the framework-independent API without loading the default React UI.

```ts
import { createConsoleMarkdownAddon } from "@moyarich/console-addon-markdown/headless";

const addon = createConsoleMarkdownAddon({
  render: (text) => text,
});
```

The callback is a plain-text placeholder; replace it with your host's Markdown renderer and sanitize untrusted content. React and MDX are not needed for this entry.

Register the addon with your Console host when you need its extension contributions. Use the package root for the built-in React presentation.

## Learn more

Explore [runnable package examples](./examples) and the [Console documentation](https://moyarich.github.io/console/) for available settings and integration patterns.

Review the [changelog](./CHANGELOG.md) for changes by version and [package metadata](./package.json) for dependency requirements.

## License

MIT
