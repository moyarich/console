import { useMemo, useRef, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Console,
  type ConsoleHandle,
  type ConsoleMessageModeProps,
} from "@moyarich/console";
import type { ConsoleMessageData } from "@moyarich/console-core";
import { createImperativeScrollingAddon } from "@moyarich/console-addon-imperative-scrolling";

const messages: ConsoleMessageData[] = Array.from(
  { length: 60 },
  (_, index) => ({
    id: `story-message-${index + 1}`,
    method: index === 29 ? "warn" : "log",
    depth: 0,
    data: [
      `Story message ${index + 1}`,
      index === 29 ? { status: "warning target" } : { status: "complete" },
    ],
  }),
);

const meta = {
  component: Console,
  parameters: {
    layout: "centered",
  },
} satisfies Meta<ConsoleMessageModeProps>;

export default meta;
type Story = StoryObj<ConsoleMessageModeProps>;

function ImperativeScrollControlsStory(args: ConsoleMessageModeProps) {
  const consoleRef = useRef<ConsoleHandle>(null);
  const [position, setPosition] = useState("Ready");
  const addons = useMemo(() => [createImperativeScrollingAddon()], []);

  const run = (action: (handle: ConsoleHandle) => void) => {
    const handle = consoleRef.current;
    if (!handle) return;

    action(handle);
    setPosition(
      handle.isAtTop()
        ? "At top"
        : handle.isAtBottom()
          ? "At bottom"
          : "Between top and bottom",
    );
  };

  return (
    <div style={{ width: 760, maxWidth: "90vw" }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          marginBottom: 10,
        }}
      >
        <button
          className="story-button"
          type="button"
          onClick={() => run((handle) => handle.scrollToTop())}
        >
          Top
        </button>
        <button
          className="story-button"
          type="button"
          onClick={() =>
            run((handle) =>
              handle.scrollToMessage("story-message-30", {
                block: "center",
              }),
            )
          }
        >
          Jump to message 30
        </button>
        <button
          className="story-button"
          type="button"
          onClick={() => run((handle) => handle.scrollToBottom())}
        >
          Bottom
        </button>
        <button
          className="story-button"
          type="button"
          onClick={() => run((handle) => handle.focus())}
        >
          Focus
        </button>
        <span style={{ alignSelf: "center", fontSize: 12 }}>{position}</span>
      </div>

      <Console {...args} ref={consoleRef} addons={addons} />
    </div>
  );
}

export const ImperativeScrollControls: Story = {
  render: (args) => <ImperativeScrollControlsStory {...args} />,
  args: {
    messages,
    title: "Imperative scroll controls",
    subtitle:
      "Core ConsoleHandle and workspace addon share one viewport implementation.",
    style: { width: "100%", height: 320 },
    autoScroll: true,
  },
};
