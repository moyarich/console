import { useMemo } from "react";
import { Console } from "@moyarich/console";
import { createTestResultsAddon } from "@moyarich/console-addon-test-results/react";

export default function Example() {
  const addon = useMemo(() => {
    const instance = createTestResultsAddon();
    instance.controller.setResults([
      { id: "1", name: "Positive numbers", status: "passed", durationMs: 2, input: "[1, 2]", expected: "3", actual: "3" },
      { id: "2", name: "Empty array", status: "failed", durationMs: 1, input: "[]", expected: "0", actual: "undefined" },
    ]);
    return instance;
  }, []);

  return <Console mode="terminal" messages={["Running tests...\n"]} addons={[addon]} />;
}
