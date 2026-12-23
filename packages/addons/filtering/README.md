# @moyarich/console-addon-filtering

Filter structured Console messages. Filter by message level, source, or text using built-in controls or an observable headless controller.

[Documentation and live examples](https://moyarich.github.io/console/)

## Install

```bash
npm install @moyarich/console @moyarich/console-addon-filtering react
```

Configure the `@moyarich` scope and authenticate with GitHub Packages as described in the [installation guide](../../../README.md#installation).

Requires Node.js 22+ and `@moyarich/console-core@^0.3.0`. The default React UI requires React 18+.

## Quick start

```tsx
import { Console } from "@moyarich/console";
import { createConsoleFilteringAddon } from "@moyarich/console-addon-filtering";

const addons = [createConsoleFilteringAddon()];

// Pass your application's structured messages to Console.
<Console messages={messages} addons={addons} />;
```

The addon is optional and can be combined with other Console addons. The host application remains responsible for supplying and retaining messages.

## Features and customization

Filter by severity, source, or text. Customize the controls with public CSS properties or build your own interface using `/headless`.

See the [theme reference](./THEMING.md) for CSS properties and defaults.

## Learn more

Explore [runnable package examples](./examples) and the [Console documentation](https://moyarich.github.io/console/) for available settings and integration patterns.

Review the [changelog](./CHANGELOG.md) for changes by version and [package metadata](./package.json) for dependency requirements.

## License

MIT
