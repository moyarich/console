import { useState } from "react";
import { Console } from "@moyarich/console";
import { createConsoleMarkdownAddon } from "@moyarich/console-addon-markdown/react";
import type { ConsoleMessageData } from "@moyarich/console-core";

const messages: ConsoleMessageData[] = [
  { id: "start", method: "log", depth: 0, data: ["## Build report\n\n**Ready** — `npm run build`"] },
  { id: "warn", method: "warn", depth: 0, data: ["Build warning"] },
];

export default function Example() {
  const [addon] = useState(() => createConsoleMarkdownAddon({ highlightCode: false, components: { h2: ({ children }) => <h3>{children}</h3> } }));
  return <Console messages={messages} addons={[addon]} />;
}
