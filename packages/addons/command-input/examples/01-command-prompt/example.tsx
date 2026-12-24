import { useMemo, useState } from "react";
import { Console } from "@moyarich/console";
import type { ConsoleStdoutEntry } from "@moyarich/console-core";
import { createCommandInputAddon } from "@moyarich/console-addon-command-input";
import "@moyarich/console/styles.css";
import "@moyarich/console-addon-command-input/styles.css";

export default function Example() {
  const [messages, setMessages] = useState<ConsoleStdoutEntry[]>([
    { id: "intro", data: "Type help to see available commands." },
  ]);
  const [addon] = useState(() =>
    createCommandInputAddon({
      complete: (value) =>
        ["help", "status", "echo ", "clear", "sleep"].filter((command) =>
          command.startsWith(value),
        ),
      async onSubmit(command, { signal }) {
        if (command === "clear") {
          setMessages([]);
          return;
        }
        setMessages((current) => [
          ...current,
          { data: "$ " + command },
        ]);
        if (command === "sleep") {
          await new Promise<void>((resolve) => {
            if (signal.aborted) {
              resolve();
              return;
            }
            const timeout = setTimeout(resolve, 2000);
            signal.addEventListener(
              "abort",
              () => {
                clearTimeout(timeout);
                resolve();
              },
              { once: true },
            );
          });
          if (signal.aborted) {
            setMessages((current) => [...current, { data: "Cancelled." }]);
            return;
          }
        }
        const result =
          command === "help"
            ? "Commands: help, status, echo <text>, clear, sleep"
            : command === "status"
              ? "System ready."
              : command.startsWith("echo ")
                ? command.slice(5)
                : command === "sleep"
                  ? "Completed."
                  : "Unknown command.";
        setMessages((current) => [...current, { data: result }]);
      },
      onError(error) {
        setMessages((current) => [
          ...current,
          { data: "Command failed: " + String(error), stream: "stderr" },
        ]);
      },
    }),
  );
  const addons = useMemo(() => [addon], [addon]);
  return (
    <Console
      mode="terminal"
      title="Interactive commands"
      messages={messages}
      addons={addons}
      style={{ height: 320 }}
      onClear={() => setMessages([])}
    />
  );
}
