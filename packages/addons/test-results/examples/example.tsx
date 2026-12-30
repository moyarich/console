import { useMemo, useState } from "react";
import { Console } from "@moyarich/console";
import { createTestResultsAddon } from "@moyarich/console-addon-test-results/react";

const cases = [
  { id: "1", name: "Positive numbers", input: [1, 2], expected: 3 },
  { id: "2", name: "Empty array", input: [], expected: 0 },
  { id: "3", name: "Negative numbers", input: [-1, -2], expected: -3 },
];

export default function Example() {
  const addon = useMemo(() => createTestResultsAddon(), []);
  const [running, setRunning] = useState(false);

  async function runTests() {
    setRunning(true);
    addon.controller.setResults(
      cases.map(({ id, name }) => ({ id, name, status: "pending" })),
    );
    try {
      for (const { id, name, input, expected } of cases) {
        const details = {
          id,
          name,
          input: JSON.stringify(input),
          expected: String(expected),
        };
        addon.controller.upsert({ ...details, status: "running" });
        await new Promise((resolve) => setTimeout(resolve, 300));
        const start = performance.now();
        // Deliberately omit an initial value to demonstrate a failing case.
        try {
          const actual = input.reduce((sum, value) => sum + value);
          addon.controller.upsert({
            ...details,
            status: actual === expected ? "passed" : "failed",
            actual: String(actual),
            durationMs: Math.round(performance.now() - start),
          });
        } catch (error) {
          addon.controller.upsert({
            ...details,
            status: "failed",
            error: String(error),
            durationMs: Math.round(performance.now() - start),
          });
        }
      }
    } finally {
      setRunning(false);
    }
  }

  return (
    <div style={{ display: "grid", gap: 8 }}>
      <div>
        <button disabled={running} onClick={runTests}>
          {running ? "Running..." : "Run tests"}
        </button>{" "}
        <button disabled={running} onClick={() => addon.controller.clear()}>
          Clear results
        </button>
      </div>
      <Console
        mode="terminal"
        title="Array sum tests"
        messages={["Run tests to see assertion results."]}
        addons={[addon]}
        style={{ height: 420 }}
      />
    </div>
  );
}
