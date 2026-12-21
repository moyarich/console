import { useMemo, useState } from "react";
import { Console, type ConsoleHeader } from "@moyarich/console";
import {
  consoleExtensionPoints,
  type ConsoleAddon,
  type ConsoleMessageData,
} from "@moyarich/console-core";
import "@moyarich/console/styles.css";

const initialMessages: ConsoleMessageData[] = [
  { method: "log", data: ["Application ready"], depth: 0 },
];

export default function CustomHeaderExample() {
  const [messages, setMessages] = useState(initialMessages);
  const [layout, setLayout] = useState("custom");

  const addons = useMemo<ConsoleAddon[]>(
    () => [
      {
        id: "example.runtime",
        activate(host) {
          host.extensions.register(consoleExtensionPoints.panelElement, {
            id: "example.runtime.label",
            placement: "header-start",
            render: () => <span>JavaScript</span>,
          });
          host.extensions.register(consoleExtensionPoints.panelElement, {
            id: "example.runtime.status",
            placement: "header-end",
            render: ({ hasMessages }) => (
              <span>{hasMessages ? "Output ready" : "Empty"}</span>
            ),
          });
          host.extensions.register(consoleExtensionPoints.panelAction, {
            id: "example.runtime.append",
            label: "Append output",
            onSelect: () =>
              setMessages((current) => [
                ...current,
                { method: "info", data: ["Runtime check complete"], depth: 0 },
              ]),
          });
        },
      },
      {
        id: "example.session",
        activate(host) {
          host.extensions.register(consoleExtensionPoints.panelElement, {
            id: "example.session.label",
            placement: "header-end",
            render: () => <span>Session 1</span>,
          });
          host.extensions.register(consoleExtensionPoints.panelAction, {
            id: "example.session.reset",
            label: "Reset session",
            onSelect: () => setMessages(initialMessages),
          });
        },
      },
    ],
    [],
  );

  const header: ConsoleHeader =
    layout === "hidden" ? null : layout === "replacement" ? (
      <strong>Host-owned header</strong>
    ) : layout === "custom" ? (
      ({ start, end, actions }) => (
        <>
          <strong style={{ marginInlineEnd: "auto" }}>Output</strong>
          {start}
          {end}
          {actions}
        </>
      )
    ) : undefined;

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <label>
        Header layout{" "}
        <select
          value={layout}
          onChange={(event) => setLayout(event.target.value)}
        >
          <option value="default">Default</option>
          <option value="custom">Custom with addon slots</option>
          <option value="replacement">Replace with React content</option>
          <option value="hidden">Hidden</option>
        </select>
      </label>
      <Console
        title="Runtime console"
        outputLabel="Runtime output"
        messages={messages}
        addons={addons}
        onClear={() => setMessages([])}
        header={header}
      />
    </div>
  );
}
