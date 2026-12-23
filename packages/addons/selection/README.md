# @moyarich/console-addon-selection

Select Console messages. Select message IDs individually or in visible ranges, with optional message actions and decorations.

[Documentation and live examples](https://moyarich.github.io/console/)

## Install

```bash
npm install @moyarich/console @moyarich/console-addon-selection react
```

Configure the `@moyarich` scope and authenticate with GitHub Packages as described in the [installation guide](../../../README.md#installation).

Required peer dependencies: `@moyarich/console-core@^0.3.0`, `react@>=18`.

## Quick start

```tsx
import { Console } from "@moyarich/console";
import { createConsoleSelectionAddon } from "@moyarich/console-addon-selection";

const addons = [createConsoleSelectionAddon()];

// Pass your application's structured messages to Console.
<Console messages={messages} addons={addons} />;
```

The addon is optional and can be combined with other Console addons. The host application remains responsible for supplying and retaining messages.

## Custom presentation

Expose a React-free `/headless` entry point for message selection, visible ranges and optional declarative actions. Support custom message decorations and placement.

The headless entry registers no default selection UI or action; the React root keeps its existing defaults.

## Headless usage (0.4.0+)

Import from the explicit `/headless` subpath to use the framework-independent API without loading the default React UI.

```ts
import { createConsoleSelectionAddon } from "@moyarich/console-addon-selection/headless";

const addon = createConsoleSelectionAddon();
addon.controller.select("message-1");
```

No default selection decoration or action is registered. Supply renderDecoration or enable messageAction when needed. Range selection uses active host data.

Register the addon with your Console host when you need its extension contributions. Use the package root for the built-in React presentation.

## Learn more

Explore [runnable package examples](./examples) and the [Console documentation](https://moyarich.github.io/console/) for available settings and integration patterns.

Review the [changelog](./CHANGELOG.md) for changes by version and [package metadata](./package.json) for dependency requirements.

## License

MIT
