# Command input addon

Add an application-owned command prompt to Console. Import the addon stylesheet alongside Console styles. The default entry requires React; use `/headless` for the controller without React.

```tsx
import { createCommandInputAddon } from "@moyarich/console-addon-command-input";
import "@moyarich/console-addon-command-input/styles.css";

const addon = createCommandInputAddon({
  onSubmit: async (command, { signal }) => {
    // Delegate execution and output to your application.
    await executeCommand(command, signal);
  },
});
```

Pass the addon to Console's addons prop. Arrow keys navigate history. Cancellation signals the application handler; the handler must cooperate with the signal.
