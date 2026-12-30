import { useState } from "react";
import { Console } from "@moyarich/console";
import { createConsoleAnnotationsAddon } from "@moyarich/console-addon-annotations/react";
import type { ConsoleMessageData } from "@moyarich/console-core";

const messages: ConsoleMessageData[] = [
  { id: "start", method: "log", depth: 0, data: ["Build started"] },
  { id: "warn", method: "warn", depth: 0, data: ["Build warning"] },
];

export default function Example() {
  const [addon] = useState(() => createConsoleAnnotationsAddon({ badge: { icon: "◆", showCount: false } }));
  return <Console messages={messages} addons={[addon]} />;
}
