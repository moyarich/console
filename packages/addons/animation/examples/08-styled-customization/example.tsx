import { useState } from "react";
import { Console } from "@moyarich/console";
import { createConsoleAnimationAddon } from "@moyarich/console-addon-animation/react";
import type { ConsoleMessageData } from "@moyarich/console-core";

const messages: ConsoleMessageData[] = [
  { id: "start", method: "log", depth: 0, data: ["Build started"] },
  { id: "warn", method: "warn", depth: 0, data: ["Build warning"] },
];

export default function Example() {
  const [addon] = useState(() => createConsoleAnimationAddon({ effect: "fade-slide", duration: 0.5, style: { paddingBlock: 4 } }));
  return <Console messages={messages} addons={[addon]} />;
}
