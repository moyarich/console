import { useState, useSyncExternalStore } from "react";
import { Console } from "@moyarich/console";
import { createConsoleSearchAddon } from "@moyarich/console-addon-search/headless";
import type { ConsoleMessageData } from "@moyarich/console-core";

const messages: ConsoleMessageData[] = [
  { id: "start", method: "log", depth: 0, data: ["Build started"] },
  { id: "retry", method: "warn", depth: 0, data: ["Retry build"] },
  { id: "done", method: "log", depth: 0, data: ["Build complete"] },
];

export default function Example() {
  const [addon] = useState(() => createConsoleSearchAddon());
  const { controller } = addon;
  const state = useSyncExternalStore(
    controller.subscribe,
    controller.getState,
    controller.getState,
  );
  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          flexWrap: "wrap",
          marginBottom: 8,
        }}
      >
        <input
          type="search"
          aria-label="Search build output"
          placeholder="Find in output"
          value={state.query}
          onChange={(event) => controller.setQuery(event.currentTarget.value)}
        />
        <button
          type="button"
          disabled={!state.matches.length}
          onClick={() => controller.previous()}
        >
          Previous
        </button>
        <button
          type="button"
          disabled={!state.matches.length}
          onClick={() => controller.next()}
        >
          Next
        </button>
        <span role="status">{state.matches.length} matches</span>
      </div>
      <Console messages={messages} addons={[addon]} />
    </div>
  );
}
