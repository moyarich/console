import { useState, useSyncExternalStore } from "react";
import { Console } from "@moyarich/console";
import { createCommandInputAddon } from "@moyarich/console-addon-command-input/headless";
import type { ConsoleMessageData } from "@moyarich/console-core";

export default function Example() {
  const [messages, setMessages] = useState<ConsoleMessageData[]>([]);
  const [addon] = useState(() =>
    createCommandInputAddon({
      onSubmit(command) {
        setMessages((current) => [
          ...current,
          { method: "log", depth: 0, data: [command] },
        ]);
      },
    }),
  );
  const { controller } = addon;
  const state = useSyncExternalStore(
    controller.subscribe,
    controller.getState,
    controller.getState,
  );

  return (
    <div style={{ display: "grid", gap: 8 }}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void controller.submit();
        }}
      >
        <input
          aria-label="Command"
          value={state.value}
          onChange={(event) => controller.setValue(event.target.value)}
        />
        <button type="submit" disabled={state.running || !state.value.trim()}>
          Submit
        </button>
      </form>
      <Console messages={messages} addons={[addon]} />
    </div>
  );
}
