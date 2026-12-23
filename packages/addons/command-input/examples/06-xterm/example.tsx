import { useMemo, useState, useSyncExternalStore } from "react";
import { Console } from "@moyarich/console";
import type { ConsoleStdoutEntry } from "@moyarich/console-core";
import { createCommandInputAddon } from "@moyarich/console-addon-command-input";
import { createConsoleXtermAddon } from "@moyarich/console-addon-xterm";
import "@moyarich/console-addon-command-input/styles.css";

const commands = ["help", "greet", "build"];

export default function Example() {
  const [messages, setMessages] = useState<ConsoleStdoutEntry[]>([]);
  const [enabled, setEnabled] = useState(true);
  const [commandInput] = useState(() =>
    createCommandInputAddon({
      echo: (command) => ({ data: "$ " + command + "\r\n" }),
      complete: (value) => commands.filter((command) => command.startsWith(value)),
      onOutput(entry) {
        setMessages((current) => [...current, entry]);
      },
      async onSubmit(command, { write, readLine, signal }) {
        switch (command.trim()) {
          case "help":
            write({ data: commands.join(", ") + "\r\n" });
            break;
          case "greet": {
            const name = await readLine("Name:");
            write({ data: "Hello, " + name + "\r\n" });
            break;
          }
          case "build":
            for (let step = 1; step <= 5; step++) {
              if (signal.aborted) return;
              write({ data: "\u001b[36mBuilding " + step + "/5\u001b[0m\r\n" });
              await new Promise<void>((resolve) => setTimeout(resolve, 300));
            }
            write({ data: "\u001b[32mBuild complete\u001b[0m\r\n" });
            break;
          default:
            write({ data: "\u001b[31mUnknown command\u001b[0m\r\n", stream: "stderr" });
        }
      },
    }),
  );
  const state = useSyncExternalStore(
    commandInput.controller.subscribe,
    commandInput.controller.getState,
    commandInput.controller.getState,
  );
  const xterm = useMemo(() => createConsoleXtermAddon(), []);
  const addons = useMemo(
    () => (enabled ? [commandInput, xterm] : [commandInput]),
    [enabled, commandInput, xterm],
  );

  return (
    <div style={{ display: "grid", gap: 8 }}>
      <label>
        <input
          type="checkbox"
          checked={enabled}
          disabled={state.running}
          onChange={(event) => setEnabled(event.target.checked)}
        />{" "}
        Use Xterm
      </label>
      <Console mode="terminal" messages={messages} addons={addons} style={{ height: 350 }} />
    </div>
  );
}
