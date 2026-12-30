import { useState } from "react";
import { Console } from "@moyarich/console";
import { createConsoleSelectionAddon } from "@moyarich/console-addon-selection/react";
import type { ConsoleMessageData } from "@moyarich/console-core";

const messages: ConsoleMessageData[] = [
  { id: "start", method: "log", depth: 0, data: ["Build started"] },
  { id: "warn", method: "warn", depth: 0, data: ["Build warning"] },
];

export default function Example() {
  const [addon] = useState(() => createConsoleSelectionAddon({ indicator: { icon: "✓" } }));
  return <Console messages={messages} addons={[addon]} />;
}
