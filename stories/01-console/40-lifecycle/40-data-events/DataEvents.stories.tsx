import { useCallback, useState } from "react";
import { useArgs } from "storybook/preview-api";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Console,
  type ConsoleMessageModeProps,
  type ConsoleTerminalModeProps,
} from "@moyarich/console";
import type {
  ConsoleMessageData,
  ConsoleStdoutEntry,
} from "@moyarich/console-core";

const initialMessages: ConsoleMessageData[] = [
  { id: "initial", method: "info", depth: 0, data: ["Initial data"] },
];
const initialOutput: readonly (ConsoleStdoutEntry | string)[] = [
  "Initial terminal output",
];

type LifecycleArgs = Omit<
  ConsoleMessageModeProps,
  | "mode"
  | "messages"
  | "output"
  | "error"
  | "onMessagesChange"
  | "filter"
  | "messageRenderers"
> & {
  messages: NonNullable<ConsoleMessageModeProps["messages"]>;
  terminalMessages: NonNullable<ConsoleTerminalModeProps["messages"]>;
};

function DataEventsExample({
  args,
  updateArgs,
}: {
  args: LifecycleArgs;
  updateArgs: (args: Partial<LifecycleArgs>) => void;
}) {
  const { messages, terminalMessages, ...presentationArgs } = args;
  const [mode, setMode] = useState<"console" | "terminal">("console");
  const [events, setEvents] = useState<string[]>([]);
  const decorated = args.showHeader === false;
  const [modeTransitions, setModeTransitions] = useState<string[]>([]);
  const onModeChange = useCallback(
    (next: "console" | "terminal", previous: "console" | "terminal") => {
      setModeTransitions((current) => [...current, `${previous}->${next}`]);
    },
    [],
  );
  const onMessagesChange = useCallback(
    (next: readonly ConsoleMessageData[]) => {
      setEvents((current) => [...current, `messages:${next.length}`]);
    },
    [],
  );
  const onOutputChange = useCallback(
    (next: readonly (ConsoleStdoutEntry | string)[]) => {
      setEvents((current) => [...current, `output:${next.length}`]);
    },
    [],
  );
  return (
    <div style={{ display: "grid", gap: 8, maxWidth: 800 }}>
      <div className="story-toolbar" role="group" aria-label="Story controls">
        <button
          className="story-button"
          onClick={() =>
            setMode((value) => (value === "console" ? "terminal" : "console"))
          }
        >
          Switch mode
        </button>
        <button
          className="story-button"
          onClick={() => updateArgs({ showHeader: decorated })}
        >
          Toggle presentation
        </button>
        <button
          className="story-button"
          onClick={() =>
            updateArgs({
              messages: [
                ...messages,
                {
                  id: `message-${messages.length}`,
                  method: "log",
                  depth: 0,
                  data: ["New message"],
                },
              ],
            })
          }
        >
          Add message
        </button>
        <button
          className="story-button"
          onClick={() =>
            updateArgs({
              terminalMessages: [...terminalMessages, "New terminal output"],
            })
          }
        >
          Add terminal output
        </button>
        <button
          className="story-button"
          onClick={() => {
            updateArgs({ messages: [], terminalMessages: [] });
          }}
        >
          Clear input
        </button>
      </div>
      {mode === "console" ? (
        <Console
          {...presentationArgs}
          messages={messages}
          onMessagesChange={onMessagesChange}
          onModeChange={onModeChange}
          error={decorated ? "Presentation error" : undefined}
        />
      ) : (
        <Console
          {...presentationArgs}
          mode="terminal"
          messages={terminalMessages}
          onOutputChange={onOutputChange}
          onModeChange={onModeChange}
        />
      )}
      <output aria-label="Mode transition events">
        {modeTransitions.join(", ")}
      </output>
      <output aria-label="Data lifecycle events">{events.join(", ")}</output>
    </div>
  );
}
const meta = {
  component: Console,
  render: function Render(args) {
    const [, updateArgs] = useArgs<LifecycleArgs>();
    return <DataEventsExample args={args} updateArgs={updateArgs} />;
  },
  args: {
    messages: initialMessages,
    terminalMessages: initialOutput,
    showHeader: true,
  },
  argTypes: {
    terminalMessages: { control: "object", table: { category: "Data" } },
    disabledAddonIds: { control: false },
    valueDisplay: { control: false },
  },
} satisfies Meta<LifecycleArgs>;
export default meta;
type Story = StoryObj<typeof meta>;
export const DataEvents: Story = {};
