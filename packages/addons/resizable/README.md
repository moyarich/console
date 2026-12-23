# @moyarich/console-addon-resizable

Resize the Console panel. Add configurable resize handles, sizing limits, and resize callbacks without changing output behavior.

[Documentation and live examples](https://moyarich.github.io/console/)

## Install

```bash
npm install @moyarich/console @moyarich/console-addon-resizable react
```

Configure the `@moyarich` scope and authenticate with GitHub Packages as described in the [installation guide](../../../README.md#installation).

Required peer dependencies: `@moyarich/console-core@^0.3.0`, `react@>=18`.

## Quick start

```tsx
import { Console } from "@moyarich/console";
import { createResizableConsoleAddon } from "@moyarich/console-addon-resizable";

const addons = [createResizableConsoleAddon()];

// Pass your application's structured messages to Console.
<Console messages={messages} addons={addons} />;
```

The addon is optional and can be combined with other Console addons. The host application remains responsible for supplying and retaining messages.

## Custom presentation

Use the framework-independent resize controller through `/headless`, or customize the exported React frame and its handles.

The default React frame remains available and owns no console message state.

The React frame accepts `renderHandle({ axis, active })` for application-owned grip content, `handleLabels` for accessible names and tooltips, and `keyboardStep` / `keyboardShiftStep` for keyboard resizing. Handle geometry can be styled with public `--mr-console-resize-grip-inline-size`, `--mr-console-resize-grip-block-size`, `--mr-console-resize-handle-size`, `--mr-console-resize-corner-radius`, `--mr-console-resize-corner-offset`, and `--mr-console-resize-grip-opacity` tokens.

```tsx
createResizableConsoleAddon({
  showCornerHandle: true,
  renderHandle: ({ axis }) => <span aria-hidden="true">{axis === "both" ? "↘" : "⋮"}</span>,
  handleLabels: { both: "Resize console width and height" },
  keyboardStep: 8,
  keyboardShiftStep: 40,
});
```

The default edge grips are CSS-only pills centered on the frame perimeter. Set `showCornerHandle: true` to enable the optional diagonal grip. The visible grip dimensions and drag target size are independently themeable.

## Headless usage (0.4.0+)

```ts
import { createConsoleResizeController } from "@moyarich/console-addon-resizable/headless";

const controller = createConsoleResizeController({ direction: "both" });
const unsubscribe = controller.subscribe(() => console.log(controller.getState()));
const measurement = { width: 720, height: 300, parentWidth: 900 };
controller.startResize("both", { x: 0, y: 0 }, measurement);
controller.moveResize({ x: 20, y: 10 });
controller.endResize();
unsubscribe();
```

The host supplies measurements, pointer capture, event wiring and presentation. The controller owns sizing, constraints, axis/edge calculations, keyboard increments and observable state. No React or CSS import is required.


Import from the explicit `/headless` subpath to use the framework-independent API without loading the default React UI.

```ts
import { resolveConsoleResizeAxes, clampConsoleResizeSize } from "@moyarich/console-addon-resizable/headless";

const axes = resolveConsoleResizeAxes("both");
const width = clampConsoleResizeSize(500, 200, 400);
```

The headless entry exports the controller and pure resize helpers, not a frame component or addon factory.

Use the package root for the built-in React presentation.

## Migrating to 0.4.0

- Enable `showCornerHandle: true` to restore diagonal resizing.
- Replace `--mr-console-resize-line-length` and `--mr-console-resize-line-thickness` with `--mr-console-resize-grip-block-size` and `--mr-console-resize-grip-inline-size` respectively. Use `renderHandle` for custom icons.
- Use `--mr-console-resize-frame-border` and `--mr-console-resize-frame-radius` for the outer perimeter. Resize dimensions include the reserved handle gutters.

## Learn more

Explore [runnable package examples](./examples) and the [Console documentation](https://moyarich.github.io/console/) for available settings and integration patterns.

Review the [changelog](./CHANGELOG.md) for changes by version and [package metadata](./package.json) for dependency requirements.

## License

MIT
