# @moyarich/console-addon-process-state

Track terminal process progress. Interpret OSC progress, working directory, command lifecycle, and notifications without requiring xterm.js.

[Documentation and live examples](https://moyarich.github.io/console/)

## Install

```bash
npm install @moyarich/console @moyarich/console-addon-process-state react
```

Configure the `@moyarich` scope and authenticate with GitHub Packages as described in the [installation guide](../../../README.md#installation).

Required peer dependencies: `@moyarich/console-core@^0.3.0`, `react@>=18`.

## Quick start

```tsx
import { Console } from "@moyarich/console";
import { createConsoleProcessStateAddon } from "@moyarich/console-addon-process-state";

const addons = [createConsoleProcessStateAddon()];

// Pass your application's terminal output entries to Console.
<Console mode="terminal" messages={messages} addons={addons} />;
```

The addon is optional and can be combined with other Console addons. Use terminal mode when passing process output.

## Custom presentation

Expose a React-free `/headless` entry point for state controllers and process-control parsing. Support custom indicators and placement.

The root entry preserves the existing optional React progress indicator.

## Headless usage (0.4.0+)

Import from the explicit `/headless` subpath to use the framework-independent API without loading the default React UI.

```ts
import { createConsoleProcessStateAddon } from "@moyarich/console-addon-process-state/headless";

const addon = createConsoleProcessStateAddon();
const unsubscribe = addon.controller.subscribe(() => {
  console.log(addon.controller.getState());
});
// Call unsubscribe() when the consumer is disposed.
```

Supply renderIndicator for a custom progress indicator.

Register the addon with your Console host when you need its extension contributions. Use the package root for the built-in React presentation.

## Learn more

Explore [runnable package examples](./examples) and the [Console documentation](https://moyarich.github.io/console/) for available settings and integration patterns.

Review the [changelog](./CHANGELOG.md) for changes by version and [package metadata](./package.json) for dependency requirements.

## License

MIT
