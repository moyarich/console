# Command input addon

Adds a command prompt to Console without introducing shell execution or a second output renderer. The application owns command execution and writes output through its existing Console state.

## React presentation

```tsx
import { createCommandInputAddon } from "@moyarich/console-addon-command-input";
import "@moyarich/console-addon-command-input/styles.css";

const addon = createCommandInputAddon({
  onSubmit: async (command, { signal }) => {
    await executeCommand(command, signal);
  },
  complete: (value) => ["help", "status"].filter((name) => name.startsWith(value)),
  onHistoryChange: (history) => saveHistory(history),
  initialHistory: loadHistory(),
});

// <Console addons={[addon]} ... />
```

The `onSubmit` callback can return a Promise. `cancel()` aborts its signal, but the application handler must cooperate with cancellation. Rejected commands are forwarded to `onError` unless cancelled.

Use `input: { multiline: true }` for textarea input. Press Ctrl/Cmd+Enter to submit; use Alt+Up/Down for command history. The single-line input uses Enter to submit and Up/Down for history when suggestions are closed. When suggestions are open, Up/Down selects a suggestion, Enter accepts it, Escape dismisses the popup, and Alt+Up/Down recalls history. Tab accepts a unique completion. Multiline input retains a native completion selection control.

## Headless

```ts
import { createCommandInputAddon } from "@moyarich/console-addon-command-input/headless";

const addon = createCommandInputAddon({
  onSubmit: (command) => dispatchCommand(command),
});
addon.controller.setValue("help");
await addon.controller.submit();
```

The headless entry does not import React. Use `renderInput` to provide a custom renderer via the `panelElement` extension point. The controller exposes `getState`, `subscribe`, `setValue`, `setHistory`, `clearHistory`, `previous`, `next`, `getCompletions`, `submit`, and `cancel`. History is stored in memory; persistence is application-owned.

## Styling

The default UI uses `--mr-console-command-*` public CSS variables (gap, padding, borders, colors, focus, field and control padding). Private `--_mr-console-command-*` variables resolve those values per component. The `input` option accepts component overrides including `className` and `style`.

## Interactive input

The execution context exposes `readLine(prompt?)`, which returns a promise for the next submitted line, including an empty line. Responses are not recorded in command history. Cancellation rejects a pending input request. This is line-oriented application input, not a PTY or raw terminal stream.

While a command runs, Ctrl+C interrupts it when no input text is selected. Cancellation is cooperative; the controller remains busy until the execution callback settles. The prompt is read-only while running unless the command requests input.

## Streaming output

Use `onOutput` to append stdout/stderr entries to Console messages. The execution context's `write(entry)` forwards output while the command is active. Set `echo: true` to echo commands, or supply a formatter. No terminal emulator is required.

## Independent command sessions

Import `createCommandInputController` from `@moyarich/console-addon-command-input/headless` to create standalone sessions without registering an addon or mounting React. Each controller owns its own history, input, execution and cancellation state. Call `cancel()` when disposing a session. Use the addon factory when integrating a session with Console's extension registry.
