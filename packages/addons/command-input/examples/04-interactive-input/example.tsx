import { useState } from "react";
import { Console } from "@moyarich/console";
import { createCommandInputAddon } from "@moyarich/console-addon-command-input";
import type { ConsoleStdoutEntry } from "@moyarich/console-core";
import "@moyarich/console-addon-command-input/styles.css";

export default function Example() {
  const [messages, setMessages] = useState<ConsoleStdoutEntry[]>([
    { data: "Run greet to start." },
  ]);
  const [addon] = useState(() =>
    createCommandInputAddon({
      async onSubmit(command, { readLine, signal }) {
        if (command !== "greet") return;
        const name = await readLine("Name:");
        if (!signal.aborted) {
          setMessages((current) => [...current, { data: "Hello, " + name }]);
        }
      },
    }),
  );
  return <Console mode="terminal" messages={messages} addons={[addon]} />;
}
