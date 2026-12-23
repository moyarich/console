# @moyarich/console-addon-process-state

Track terminal process progress. Interpret OSC progress, working directory, command lifecycle, and notifications without requiring xterm.js.

[Documentation and live examples](https://moyarich.github.io/console/)

## Install

```bash
npm install @moyarich/console @moyarich/console-addon-process-state react
```

Configure the `@moyarich` scope and authenticate with GitHub Packages as described in the [installation guide](../../../README.md#installation).

Requires Node.js 22+ and `@moyarich/console-core@^0.3.0`. The default React UI requires React 18+.

## Quick start

```tsx
import { Console } from "@moyarich/console";
import { createConsoleProcessStateAddon } from "@moyarich/console-addon-process-state";

const addons = [createConsoleProcessStateAddon()];

// Pass your application's terminal output entries to Console.
<Console mode="terminal" messages={messages} addons={addons} />;
```

The addon is optional and can be combined with other Console addons. Use terminal mode when passing process output.

## Features and customization

Display terminal progress and process status without xterm.js. Use `/headless` for custom indicators and process state.

## Learn more

Explore [runnable package examples](./examples) and the [Console documentation](https://moyarich.github.io/console/) for available settings and integration patterns.

Review the [changelog](./CHANGELOG.md) for changes by version and [package metadata](./package.json) for dependency requirements.

## License

MIT
