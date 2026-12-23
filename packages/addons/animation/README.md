# @moyarich/console-addon-animation

Animate console and terminal entries. Fade, slide, reveal, and sequencing effects; the original output renderer still handles links and values.

[Documentation and live examples](https://moyarich.github.io/console/)

## Install

```bash
npm install @moyarich/console @moyarich/console-addon-animation react motion
```

Configure the `@moyarich` scope and authenticate with GitHub Packages as described in the [installation guide](../../../README.md#installation).

Required peer dependencies: `@moyarich/console-core@^0.3.0`, `react@>=18`, `motion@^12.0.0`.

## Quick start

```tsx
import { Console } from "@moyarich/console";
import { createConsoleAnimationAddon } from "@moyarich/console-addon-animation";

const addons = [createConsoleAnimationAddon()];

// Pass your application's structured messages to Console.
<Console messages={messages} addons={addons} />;
```

The addon is optional and can be combined with other Console addons. The host application remains responsible for supplying and retaining messages.

## Custom presentation

Expose sequencing and timing helpers through `/headless`, and allow a custom entry wrapper with access to the addon-owned completion and sequence state.

React and Motion are optional peers for the headless entry; install both when using the default animation wrapper.

## Headless usage (0.4.0+)

Import from the explicit `/headless` subpath to use the framework-independent API without loading the default React UI.

```ts
import { getConsoleAnimationDelay } from "@moyarich/console-addon-animation/headless";

const delay = getConsoleAnimationDelay(2, { wait: 100, stagger: 50 });
```

The headless entry exports timing and sequencing helpers, not the React addon factory.

Use the package root for the built-in React presentation.

## Learn more

Explore [runnable package examples](./examples) and the [Console documentation](https://moyarich.github.io/console/) for available settings and integration patterns.

Review the [changelog](./CHANGELOG.md) for changes by version and [package metadata](./package.json) for dependency requirements.

## License

MIT
