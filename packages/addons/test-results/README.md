# Console test results addon

Display application-owned test results in Console. Supports pending, running, passed, failed and skipped cases, duration, input, expected and actual output, and error details.

Requires Node.js 22+ and Console Core 0.4.x. Install React 18+ for the default UI.

## React usage

```tsx
import { useMemo } from "react";
import { Console } from "@moyarich/console";
import { createTestResultsAddon } from "@moyarich/console-addon-test-results";
import "@moyarich/console-addon-test-results/styles.css";

export default function Example() {
  const addon = useMemo(() => createTestResultsAddon(), []);

  function runTest() {
    const test = { id: "sum", name: "Sum", input: "[1, 2]", expected: "3" };
    addon.controller.upsert({ ...test, status: "running" });
    const start = performance.now();
    const actual = [1, 2].reduce((sum, value) => sum + value, 0);
    addon.controller.upsert({
      ...test,
      status: actual === 3 ? "passed" : "failed",
      actual: String(actual),
      durationMs: performance.now() - start,
    });
  }

  return (
    <>
      <button onClick={runTest}>Run test</button>
      <button onClick={() => addon.controller.clear()}>Clear</button>
      <Console addons={[addon]} messages={[]} style={{ height: 360 }} />
    </>
  );
}
```

## Headless usage

```ts
import { createTestResultsController } from "@moyarich/console-addon-test-results/headless";

const controller = createTestResultsController();
const unsubscribe = controller.subscribe(() => {
  console.log(controller.getState().counts);
});

controller.setResults([{ id: "1", name: "Empty input", status: "pending" }]);
controller.upsert({ id: "1", name: "Empty input", status: "passed" });
unsubscribe();
```

The addon does not execute tests. Feed results from your own runner. Use `setResults` to replace a batch, `upsert` to replace a result by ID (not merge fields), and `clear` to reset results.

[Documentation](https://moyarich.github.io/console/#/package-addons-test-results/overview)
