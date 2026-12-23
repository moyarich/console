import { useMemo, useState, type CSSProperties } from "react";
import { GripVertical, GripHorizontal, MoveDiagonal2 } from "lucide-react";
import { Console } from "@moyarich/console";
import type { ConsoleMessageData } from "@moyarich/console-core";
import {
  createResizableConsoleAddon,
  type ConsoleResizeDirection,
} from "@moyarich/console-addon-resizable";

import "@moyarich/console/styles.css";

const directions: ConsoleResizeDirection[] = [
  "vertical",
  "horizontal",
  "both",
  "block",
  "inline",
];

const messages: ConsoleMessageData[] = Array.from(
  { length: 24 },
  (_, index) => ({
    id: `resize-${index}`,
    method: index % 8 === 0 ? "warn" : "log",
    depth: 0,
    data: [
      `Message ${index + 1}`,
      {
        status: index % 8 === 0 ? "warning" : "ready",
        resizeSafe: true,
      },
    ],
  }),
);

const resizeTheme = {
  "--mr-console-panel-width": "100%",
  "--mr-console-panel-height": "100%",
  "--mr-console-panel-min-width": "0",
  "--mr-console-panel-min-height": "0",
  "--mr-console-resize-handle-size": "16px",
  "--mr-console-resize-grip-inline-size": "6px",
  "--mr-console-resize-grip-block-size": "28px",
  "--mr-console-resize-separator-grip-color": "light-dark(#667085, #98a2b3)",
  "--mr-console-resize-separator-active-grip-color": "light-dark(#344054, #eaecf0)",
} as CSSProperties;

export default function ResizableConsoleExample() {
  const [direction, setDirection] = useState<ConsoleResizeDirection>("both");

  const [customHandles, setCustomHandles] = useState(false);

  const resizableAddon = useMemo(
    () =>
      createResizableConsoleAddon({
        direction,
        defaultWidth: 720,
        defaultHeight: 300,
        minWidth: 320,
        minHeight: 180,
        maxHeight: 600,
        style: resizeTheme,
        showCornerHandle: customHandles,
        renderHandle: customHandles ? ({ axis, active }) => {
          const Icon = axis === "horizontal" ? GripVertical : axis === "vertical" ? GripHorizontal : MoveDiagonal2;
          return <Icon size={14} opacity={active ? 1 : 0.65} aria-hidden="true" />;
        } : undefined,
      }),
    [direction, customHandles],
  );

  return (
    <div style={{ width: "100%", minWidth: 0 }}>
      <label
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          marginBottom: 12,
        }}
      >
        Resize direction
        <select
          value={direction}
          onChange={(event) =>
            setDirection(event.target.value as ConsoleResizeDirection)
          }
        >
          {directions.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </label>

      <label style={{ display: "block", marginBottom: 12 }}>
        <input type="checkbox" checked={customHandles} onChange={(event) => setCustomHandles(event.currentTarget.checked)} />{" "}
        Custom icon handles
      </label>

      <Console
        messages={messages}
        addons={[resizableAddon]}
        autoScroll={false}
        title="Resizable console"
        subtitle="Resize handles inherit the playground color scheme."
      />
    </div>
  );
}
