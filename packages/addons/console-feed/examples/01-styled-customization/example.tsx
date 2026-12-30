import { useState } from "react";
import { Console } from "@moyarich/console";
import { createConsoleFeedAddon } from "@moyarich/console-addon-console-feed/react";
import type { ConsoleMessageData } from "@moyarich/console-core";

const messages: ConsoleMessageData[] = [
  { id: "start", method: "log", depth: 0, data: ["Build started"] },
  { id: "warn", method: "warn", depth: 0, data: ["Build warning"] },
];

export default function Example() {
  const [addon] = useState(() => createConsoleFeedAddon({ renderSeverity: ({ severity }) => <strong>{severity.toUpperCase()}</strong> }));
  return <Console messages={messages} addons={[addon]} />;
}
