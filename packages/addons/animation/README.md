# @moyarich/console-addon-animation

Animate console and terminal entries. Fade, slide, reveal, and sequencing effects; the original output renderer still handles links and values.

[Documentation and live examples](https://moyarich.github.io/console/)

## Install

```bash
npm install @moyarich/console @moyarich/console-addon-animation react motion
```

Configure the `@moyarich` scope and authenticate with GitHub Packages as described in the [installation guide](../../../README.md#installation).

Requires Node.js 22+ and `@moyarich/console-core@^0.3.0`. The default React UI requires React 18+ and Motion 12.

## Quick start

```tsx
import { Console } from "@moyarich/console";
import { createConsoleAnimationAddon } from "@moyarich/console-addon-animation";

const addons = [createConsoleAnimationAddon()];

// Pass your application's structured messages to Console.
<Console messages={messages} addons={addons} />;
```

The addon is optional and can be combined with other Console addons. The host application remains responsible for supplying and retaining messages.

## Features and customization

Choose animation effects and timing, or build your own animation wrapper. Use `/headless` for timing and sequencing without React or Motion.

## Learn more

Explore [runnable package examples](./examples) and the [Console documentation](https://moyarich.github.io/console/) for available settings and integration patterns.

Review the [changelog](./CHANGELOG.md) for changes by version and [package metadata](./package.json) for dependency requirements.

## License

MIT
