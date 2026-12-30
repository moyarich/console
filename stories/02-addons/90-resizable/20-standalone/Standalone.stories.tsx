import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ConsoleMessageModeProps } from "@moyarich/console";
import { useMemo, useState, type CSSProperties } from "react";
import { Console } from "@moyarich/console";
import type { ConsoleMessageData } from "@moyarich/console-core";
import {
  createResizableConsoleAddon,
  type ConsoleResizeDirection,
} from "@moyarich/console-addon-resizable/react";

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
  "--mr-console-resize-separator-line-background-color":
    "light-dark(#d0d5dd, #475467)",
  "--mr-console-resize-separator-hover-line-background-color":
    "light-dark(#98a2b3, #667085)",
  "--mr-console-resize-separator-active-line-background-color":
    "light-dark(#475467, #d0d5dd)",
  "--mr-console-resize-separator-grip-color": "light-dark(#667085, #98a2b3)",
  "--mr-console-resize-separator-active-grip-color":
    "light-dark(#344054, #eaecf0)",
  "--mr-console-resize-separator-grip-border":
    "1px solid light-dark(#d0d5dd, #475467)",
  "--mr-console-resize-separator-grip-background-color":
    "light-dark(#ffffff, #1d2939)",
  "--mr-console-resize-separator-grip-border-radius": "999px",
  "--mr-console-resize-separator-grip-box-shadow":
    "0 2px 8px rgb(16 24 40 / 0.14)",
} as CSSProperties;

function ResizableConsoleExample(args: ConsoleMessageModeProps) {
  const [direction, setDirection] = useState<ConsoleResizeDirection>("both");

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
      }),
    [direction],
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
          className="story-select"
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

      <Console {...args} addons={[resizableAddon]} />
    </div>
  );
}

const meta = {
  component: Console,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<ConsoleMessageModeProps>;

export default meta;
type Story = StoryObj<ConsoleMessageModeProps>;

export const Standalone: Story = {
  render: (args) => (
    <div style={{ padding: 24 }}>
      <ResizableConsoleExample {...args} />
    </div>
  ),
  args: {
    messages,
    autoScroll: false,
    title: "Resizable console",
    subtitle: "Resize handles inherit the playground color scheme.",
  },
};
