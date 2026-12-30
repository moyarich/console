import { useState } from "react";
import { Console } from "@moyarich/console";
import { createConsoleFilteringAddon } from "@moyarich/console-addon-filtering/react";
import type { ConsoleMessageData } from "@moyarich/console-core";

const messages: ConsoleMessageData[] = [
  { id: "start", method: "log", depth: 0, data: ["Build started"], source: "runner", timestamp: 1767268800000 },
  { id: "warn", method: "warn", depth: 0, data: ["Build warning"], source: "worker", timestamp: 1767268801000 },
];

export default function Example() {
  const [addon] = useState(() => createConsoleFilteringAddon({ controls: { showTextFilter: true, showMethodFilter: false, showSourceFilter: false, showReset: true } }));
  return <Console messages={messages} addons={[addon]} />;
}
