# @moyarich/console-addon-resizable

Resize the Console panel. Add configurable resize handles, sizing limits, and resize callbacks without changing output behavior.

[Documentation and live examples](https://moyarich.github.io/console/)

## Install

```bash
npm install @moyarich/console @moyarich/console-addon-resizable react
```

Configure the `@moyarich` scope and authenticate with GitHub Packages as described in the [installation guide](../../../README.md#installation).

Requires Node.js 22+ and `@moyarich/console-core@^0.3.0`. The default React UI requires React 18+.

## Quick start

```tsx
import { Console } from "@moyarich/console";
import { createResizableConsoleAddon } from "@moyarich/console-addon-resizable";

const addons = [createResizableConsoleAddon()];

// Pass your application's structured messages to Console.
<Console messages={messages} addons={addons} />;
```

The addon is optional and can be combined with other Console addons. The host application remains responsible for supplying and retaining messages.

## Features and customization

Resize along either axis with keyboard-accessible handles, configurable limits, and customizable grips. Use `/headless` to build your own resize interface. Diagonal resizing is opt-in in 0.4.0; see the package guide for migration details.

## Learn more

Explore [runnable package examples](./examples) and the [Console documentation](https://moyarich.github.io/console/) for available settings and integration patterns.

Review the [changelog](./CHANGELOG.md) for changes by version and [package metadata](./package.json) for dependency requirements.

## License

MIT
