import "./example.css";
import { useState, useSyncExternalStore } from "react";
import { Console } from "@moyarich/console";
import { createConsoleSelectionAddon } from "@moyarich/console-addon-selection/headless";
import type { ConsoleMessageData } from "@moyarich/console-core";

const messages: ConsoleMessageData[] = [
  { id: "a", method: "log", depth: 0, data: ["Start"] },
  { id: "b", method: "warn", depth: 0, data: ["Retry"] },
  { id: "c", method: "log", depth: 0, data: ["Complete"] },
];

export default function Example() {
  const [addon] = useState(() =>
    createConsoleSelectionAddon({
      renderDecoration: () => <span className="mr-example-decoration" aria-label="Selected message">✓</span>,
    }),
  );
  const { controller } = addon;
  const state = useSyncExternalStore(
    controller.subscribe,
    controller.getState,
    controller.getState,
  );
  return (
    <div className="mr-example">
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          alignItems: "center",
        }}
      >
        {messages.map((message) => (
          <button className="mr-example-control"
            key={message.id}
            aria-pressed={controller.isSelected(message.id!)}
            onClick={() => controller.toggle(message.id!)}
          >
            Select {message.id}
          </button>
        ))}
        <button className="mr-example-control" onClick={() => controller.selectRange("a", "c")}>
          Select range
        </button>
        <button className="mr-example-control" onClick={() => controller.clear()}>Clear</button>
        <span className="mr-example-status" role="status">{state.selectedIds.length} selected</span>
      </div>
      <Console messages={messages} addons={[addon]} />
    </div>
  );
}
