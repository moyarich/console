import "./example.css";
import { useState, useSyncExternalStore } from "react";
import { Console } from "@moyarich/console";
import { createConsoleFilteringAddon } from "@moyarich/console-addon-filtering/headless";
import type { ConsoleMessageData } from "@moyarich/console-core";

const messages: ConsoleMessageData[] = [
  { id: "a", method: "log", depth: 0, data: ["Build started"] },
  { id: "b", method: "warn", depth: 0, data: ["Retry build"] },
  { id: "c", method: "error", depth: 0, data: ["Network error"] },
  { id: "d", method: "log", depth: 0, data: ["Build ready"] },
];

export default function Example() {
  const [addon] = useState(() => createConsoleFilteringAddon());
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
          alignItems: "center",
          gap: 8,
        }}
      >
        <input className="mr-example-control"
          aria-label="Filter messages"
          type="search"
          placeholder="Filter messages"
          value={state.text}
          onChange={(event) => controller.setText(event.currentTarget.value)}
        />
        <button className="mr-example-control"
          aria-pressed={
            state.methods?.length === 1 && state.methods[0] === "error"
          }
          onClick={() => controller.setMethods(["error"])}
        >
          Errors only
        </button>
        <button className="mr-example-control" onClick={() => controller.setMethods(null)}>All levels</button>
        <button className="mr-example-control" onClick={() => controller.reset()}>Reset</button>
        <span className="mr-example-status" role="status">
          {messages.filter((message) => controller.matches(message)).length}{" "}
          visible
        </span>
      </div>
      <Console messages={messages} addons={[addon]} />
    </div>
  );
}
