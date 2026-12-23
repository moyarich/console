import { useState } from "react";
import { Console } from "@moyarich/console";
import { createCommandInputAddon } from "@moyarich/console-addon-command-input";
import type { ConsoleStdoutEntry } from "@moyarich/console-core";
import "@moyarich/console-addon-command-input/styles.css";

export default function Example() {
  const [messages, setMessages] = useState<ConsoleStdoutEntry[]>([]);
  const [addon] = useState(() =>
    createCommandInputAddon({
      echo: (command) => ({ data: "$ " + command + "\n" }),
      onOutput(entry) {
        setMessages((current) => [...current, entry]);
      },
      async onSubmit(command, { write, signal }) {
        for (let index = 1; index <= 5; index++) {
          if (signal.aborted) return;
          write({
            data: command + ": step " + index + "\n",
            stream: index === 3 ? "stderr" : "stdout",
          });
          await new Promise<void>((resolve) => setTimeout(resolve, 300));
        }
      },
    }),
  );
  return <Console mode="terminal" messages={messages} addons={[addon]} />;
}
