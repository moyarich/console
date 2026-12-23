import { useState } from "react";
import { Console } from "@moyarich/console";
import {
  clampConsoleResizeSize,
  resolveConsoleResizeAxes,
  type ConsoleResizeDirection,
} from "@moyarich/console-addon-resizable/headless";
import type { ConsoleMessageData } from "@moyarich/console-core";

const messages: ConsoleMessageData[] = [
  { id: "one", method: "log", depth: 0, data: ["Application-owned frame"] },
];

export default function Example() {
  const [direction, setDirection] = useState<ConsoleResizeDirection>("both");
  const [width, setWidth] = useState(350);
  const [height, setHeight] = useState(180);
  const axes = resolveConsoleResizeAxes(direction);
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <label>
        Resize direction{" "}
        <select
          value={direction}
          onChange={(event) =>
            setDirection(event.currentTarget.value as ConsoleResizeDirection)
          }
        >
          <option value="both">Both</option>
          <option value="horizontal">Horizontal</option>
          <option value="vertical">Vertical</option>
        </select>
      </label>
      <label>
        Width ({width}px){" "}
        <input
          type="range"
          min={100}
          max={600}
          value={width}
          disabled={!axes.horizontal}
          onChange={(event) =>
            setWidth(
              clampConsoleResizeSize(
                Number(event.currentTarget.value),
                240,
                480,
              ),
            )
          }
        />
      </label>
      <label>
        Height ({height}px){" "}
        <input
          type="range"
          min={80}
          max={400}
          value={height}
          disabled={!axes.vertical}
          onChange={(event) =>
            setHeight(
              clampConsoleResizeSize(
                Number(event.currentTarget.value),
                120,
                300,
              ),
            )
          }
        />
      </label>
      <Console
        messages={messages}
        style={{ width, height, maxWidth: "100%" }}
      />
    </div>
  );
}
