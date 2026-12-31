# @moyarich/console

A React console toolkit for **capturing and displaying runtime output**.

Bring browser-style `console.*` messages, inspectable JavaScript values, and ANSI-formatted process output into your application. Console works well in code playgrounds, developer tools, embedded previews, and applications connected to remote runtimes.

[Documentation and live examples](https://moyarich.github.io/console/)

## Features

- **Structured messages:** Render familiar console levels and inspect JavaScript values.
- **Process output:** Display ANSI-formatted `stdout` and `stderr`.
- **Flexible capture:** Work with React state, runtime proxies, iframes, and remote message sources.
- **Customizable UI:** Extend rendering, appearance, and interactions with optional addons.
- **Large logs:** Opt into virtualized rendering when displaying high-volume output.

Console handles presentation and message transport; your application remains in control of runtime execution and lifecycle.

## Installation

```bash
npm install @moyarich/console
```

Requires React 18 or newer. If your application does not already include React, install it too:

```bash
npm install react react-dom
```

The package includes TypeScript declarations and loads its core stylesheet automatically.

### GitHub Packages setup

For installations from GitHub Packages, configure the scope and authenticate with a GitHub personal access token that has `read:packages` access:

```bash
npm config set @moyarich:registry https://npm.pkg.github.com
npm login --scope=@moyarich --registry=https://npm.pkg.github.com
```

## Quick start

```tsx
import { Console, useConsoleMessages } from "@moyarich/console";

export function AppConsole() {
  const { messages, console, clear } = useConsoleMessages();

  return (
    <>
      <button onClick={() => console.log("Hello", { ready: true })}>
        Add message
      </button>
      <Console messages={messages} onClear={clear} />
    </>
  );
}
```

Use the console-compatible producer from event handlers or runtime callbacks to add messages, and `<Console />` to display them.

## Explore

**[Interactive playground and documentation](https://moyarich.github.io/console/)** — browse runnable examples, API reference, rendering modes, customization, and addons.

- [Console examples and guides](packages/console/examples/page.mdx)
- [High-volume output accessibility](packages/console/examples/36-high-volume-accessibility/page.mdx)
- [Virtualized output guide](packages/console/examples/38-virtualization/page.mdx)
- [Console lifecycle callback contracts](docs/console-lifecycle.md)

## Packages and addons

Console is a family of independently installable packages. Start with `@moyarich/console`, then add only the capabilities your application needs.

| Package                                        | What it provides                                            |
| ---------------------------------------------- | ----------------------------------------------------------- |
| `@moyarich/console`                            | React console UI for structured messages and process output |
| `@moyarich/console-core`                       | Shared contracts for building and integrating addons        |
| `@moyarich/console-addon-animation`            | Animated process-output display                             |
| `@moyarich/console-addon-annotations`          | Message annotations and labels                              |
| `@moyarich/console-addon-command-input`       | Interactive application-owned command input                |
| `@moyarich/console-addon-console-feed`         | Console feed integration                                    |
| `@moyarich/console-addon-data-export`          | Export console output data                                  |
| `@moyarich/console-addon-diagnostics`          | Console diagnostics                                         |
| `@moyarich/console-addon-filtering`            | Filter output                                               |
| `@moyarich/console-addon-imperative-scrolling` | Programmatic scrolling and viewport controls                |
| `@moyarich/console-addon-links`                | Detect and interact with links                              |
| `@moyarich/console-addon-markdown`             | Render GitHub Flavored Markdown                             |
| `@moyarich/console-addon-metadata`             | Display message metadata                                    |
| `@moyarich/console-addon-navigation`           | Navigate between messages                                   |
| `@moyarich/console-addon-persistence`          | Save output through configurable persistence adapters       |
| `@moyarich/console-addon-process-state`        | Represent process execution state                           |
| `@moyarich/console-addon-resizable`            | Resize the console frame                                    |
| `@moyarich/console-addon-search`               | Search console output                                       |
| `@moyarich/console-addon-selection`            | Select messages                                             |
| `@moyarich/console-addon-session`              | Serialize console sessions                                  |
| `@moyarich/console-addon-xterm`                | Render output with xterm.js                                 |

For custom application interfaces, controller-based addons provide a `/headless` entry point that does not import React or styles. Use the package root for the default React UI or supply your own renderer through the addon options. A headless import does not necessarily make React an optional package dependency: check each addon's `peerDependencies` and `peerDependenciesMeta` before installing it in a React-free host. For example, the xterm addon exposes React-free terminal utilities from `/headless`, but its current package manifest still declares React as a required peer.

```ts
import { createConsoleSearchAddon } from "@moyarich/console-addon-search/headless";

const search = createConsoleSearchAddon();
search.controller.setQuery("error");
// Load search in a Console addon host; render controls in your own UI.
```

Core console features work without optional addons. Each addon is installed separately. See the [interactive documentation](https://moyarich.github.io/console/) for usage examples and integration guidance.

## License

MIT

## Local development

Run `npm run dev` to start the playground and Storybook together:

- Playground: <http://localhost:5173/>
- Storybook: <http://localhost:5173/storybook/>

Both support hot reload and link to each other. Ctrl+C stops both servers. The playground starts at port 5173 and Storybook starts internally at port 6007. Set `DEV_PORT` or `STORYBOOK_DEV_PORT` to change the starting ports. If a port is occupied, the launcher picks the next available one. Use the playground URL printed in the terminal and append `/storybook/` to open Storybook.

Use `npm run dev:playground` or `npm run storybook` to start an individual server. Run `npx playwright test -c playwright.dev.config.ts` to check navigation and live connections through the unified server.
