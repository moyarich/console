import "./example.css";
import { useMemo, useState, type ReactNode } from "react";
import { Console } from "@moyarich/console";
import {
  createConsoleMetadataAddon,
  type TimestampMode,
} from "@moyarich/console-addon-metadata/headless";
import type { ConsoleMessageData } from "@moyarich/console-core";

const timestamp = Date.UTC(2026, 0, 1, 12);
const messages: ConsoleMessageData[] = [
  {
    id: "one",
    method: "log",
    depth: 0,
    data: ["Build started"],
    source: "worker",
    timestamp,
  },
  {
    id: "two",
    method: "log",
    depth: 0,
    data: ["Build complete"],
    source: "runner",
    timestamp: timestamp + 5000,
  },
];

export default function Example() {
  const [mode, setMode] = useState<TimestampMode>("relative");
  const [source, setSource] = useState(true);
  const addon = useMemo(
    () =>
      createConsoleMetadataAddon({
        mode,
        source,
        locale: "en",
        now: () => timestamp + 10000,
        render: (labels, context) => (
          <div style={{ display: "grid", gap: 4 }}>
            <small className="mr-example-decoration">
              {[labels.source, labels.timestamp].filter(Boolean).join(" · ")}
            </small>
            {context.renderDefault() as ReactNode}
          </div>
        ),
      }),
    [mode, source],
  );
  return (
    <div className="mr-example">
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <label className="mr-example-label">
          Time format{" "}
          <select className="mr-example-control"
            value={mode}
            onChange={(event) =>
              setMode(
                event.currentTarget.value === "absolute"
                  ? "absolute"
                  : "relative",
              )
            }
          >
            <option value="relative">Relative</option>
            <option value="absolute">Absolute</option>
          </select>
        </label>
        <label className="mr-example-label">
          <input className="mr-example-control mr-example-check"
            type="checkbox"
            checked={source}
            onChange={(event) => setSource(event.currentTarget.checked)}
          />{" "}
          Show source
        </label>
      </div>
      <Console messages={messages} addons={[addon]} />
    </div>
  );
}
