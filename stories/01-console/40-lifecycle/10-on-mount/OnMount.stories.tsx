import { useCallback, useState } from "react";
import { useArgs } from "storybook/preview-api";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Console,
  type ConsoleMessageModeProps,
  type ConsoleTerminalModeProps,
  type ConsoleHandle,
} from "@moyarich/console";
import type { ConsoleMode } from "@moyarich/console-core";

const messages = [
  {
    id: "mounted",
    method: "info" as const,
    depth: 0,
    data: ["Console mounted successfully"],
  },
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

function MountCallbackExample({
  args,
  updateArgs,
}: {
  args: LifecycleArgs;
  updateArgs: (args: Partial<LifecycleArgs>) => void;
}) {
  const { messages, terminalMessages, ...presentationArgs } = args;
  const [events, setEvents] = useState<string[]>([]);
  const [mounted, setMounted] = useState(true);
  const [mode, setMode] = useState<ConsoleMode>("console");
  const [alternateCallback, setAlternateCallback] = useState(false);

  const onMount = useCallback((handle: ConsoleHandle) => {
    setEvents((current) => [...current, "mounted"]);
    handle.scrollToBottom();
    return () => setEvents((current) => [...current, "unmounted"]);
  }, []);

  const onMountReplacement = useCallback((handle: ConsoleHandle) => {
    setEvents((current) => [...current, "replacement mounted"]);
    handle.scrollToBottom();
    return () => setEvents((current) => [...current, "replacement unmounted"]);
  }, []);

  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 800 }}>
      <div className="story-toolbar" role="group" aria-label="Story controls">
        <button
          className="story-button"
          type="button"
          onClick={() => setMounted((current) => !current)}
        >
          {mounted ? "Unmount Console" : "Mount Console"}
        </button>
        <button
          className="story-button"
          type="button"
          onClick={() =>
            setMode((current) =>
              current === "console" ? "terminal" : "console",
            )
          }
        >
          Switch mode
        </button>
        <button
          className="story-button"
          type="button"
          onClick={() => setAlternateCallback((value) => !value)}
        >
          Replace callback
        </button>
        <button
          className="story-button"
          type="button"
          onClick={() =>
            updateArgs({ header: args.header === null ? undefined : null })
          }
        >
          Toggle presentation
        </button>
      </div>
      {mounted &&
        (mode === "terminal" ? (
          <Console
            {...presentationArgs}
            mode="terminal"
            onMount={alternateCallback ? onMountReplacement : onMount}
            messages={terminalMessages}
          />
        ) : (
          <Console
            {...presentationArgs}
            onMount={alternateCallback ? onMountReplacement : onMount}
            messages={messages}
          />
        ))}
      <output aria-label="Mount events">{events.join(", ")}</output>
    </div>
  );
}

const meta = {
  component: Console,
  render: function Render(args) {
    const [, updateArgs] = useArgs<LifecycleArgs>();
    return <MountCallbackExample args={args} updateArgs={updateArgs} />;
  },
  args: {
    messages,
    terminalMessages: ["Console mounted successfully"],
  },
  argTypes: {
    terminalMessages: { control: "object", table: { category: "Data" } },
    disabledAddonIds: { control: false },
    valueDisplay: { control: false },
  },
} satisfies Meta<LifecycleArgs>;
export default meta;
type Story = StoryObj<typeof meta>;
export const OnMount: Story = {};
