# Console test results addon

Display application-owned test results in Console. Supports pending, running, passed, failed and skipped cases, duration, input, expected and actual output, and error details.

Requires Node.js 22+ and Console Core 0.4.x. Install React 18+ for the default UI.

```tsx
import { createTestResultsAddon } from "@moyarich/console-addon-test-results";
import "@moyarich/console-addon-test-results/styles.css";

const addon = createTestResultsAddon();
addon.controller.upsert({ id: "1", name: "Empty input", status: "passed" });
```

Pass the addon to Console's `addons` prop. Import from `/headless` to use the controller without React. The addon does not execute tests.

[Documentation](https://moyarich.github.io/console/#/package-addons-test-results/overview)
