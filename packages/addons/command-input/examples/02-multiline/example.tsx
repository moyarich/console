import { useMemo, useState } from "react";
import { Console } from "@moyarich/console";
import type { ConsoleStdoutEntry } from "@moyarich/console-core";
import { createCommandInputAddon } from "@moyarich/console-addon-command-input";
import "@moyarich/console/styles.css";
import "@moyarich/console-addon-command-input/styles.css";

export default function Example() {
  const [messages, setMessages] = useState<ConsoleStdoutEntry[]>([
    { data: "Enter multiple lines, then press Ctrl/Cmd+Enter." },
  ]);
  const [addon] = useState(() =>
    createCommandInputAddon({
      initialValue: "first line\nsecond line",
      input: { multiline: true, prompt: ">", placeholder: "Write a command" },
      onSubmit(command) {
        setMessages((current) => [...current, { data: "$ " + command }]);
      },
    }),
  );
  const addons = useMemo(() => [addon], [addon]);
  return (
    <Console
      mode="terminal"
      title="Multiline input"
      messages={messages}
      addons={addons}
      style={{ height: 330 }}
      onClear={() => setMessages([])}
    />
  );
}
