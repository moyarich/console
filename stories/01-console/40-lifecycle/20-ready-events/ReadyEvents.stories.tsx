import { useMemo, useState } from "react";
import { useArgs } from "storybook/preview-api";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Console,
  type ConsoleMessageModeProps,
  type ConsoleTerminalModeProps,
} from "@moyarich/console";
import type { ConsoleAddon } from "@moyarich/console-core";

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

function ReadyEventsExample({
  args,
  updateArgs,
}: {
  args: LifecycleArgs;
  updateArgs: (args: Partial<LifecycleArgs>) => void;
}) {
  const { messages, terminalMessages, ...presentationArgs } = args;
  const [terminal, setTerminal] = useState(false);
  const [enabled, setEnabled] = useState(true);

  const [events, setEvents] = useState<string[]>([]);
  const [throwOnReady, setThrowOnReady] = useState(false);
  const [throwOnError, setThrowOnError] = useState(false);
  const addon = useMemo<ConsoleAddon>(
    () => ({ id: "healthy", activate: () => () => {} }),
    [],
  );
  return (
    <div>
      <div className="story-toolbar" role="group" aria-label="Story controls">
        <button
          className="story-button"
          type="button"
          onClick={() => setTerminal((v) => !v)}
        >
          Switch mode
        </button>
        <button
          className="story-button"
          type="button"
          onClick={() => setEnabled((v) => !v)}
        >
          Toggle addon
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
        <button
          className="story-button"
          type="button"
          onClick={() => setThrowOnReady((v) => !v)}
        >
          Toggle ready failure
        </button>
        <button
          className="story-button"
          type="button"
          onClick={() => setThrowOnError((v) => !v)}
        >
          Toggle error observer failure
        </button>
      </div>
      {terminal ? (
        <Console
          {...presentationArgs}
          mode="terminal"
          messages={terminalMessages}
          addons={[addon]}
          disabledAddonIds={enabled ? [] : ["healthy"]}
          onReady={({ mode, snapshot }) => {
            if (throwOnReady) throw new Error("ready observer failed");
            setEvents((current) => [
              ...current,
              `ready:${mode}:${snapshot.mode}`,
            ]);
          }}
          onError={(error, { phase }) => {
            setEvents((current) => [
              ...current,
              `error:${phase}:${String(error)}`,
            ]);
            if (throwOnError) throw new Error("error observer failed");
          }}
        />
      ) : (
        <Console
          {...presentationArgs}
          messages={messages}
          addons={[addon]}
          disabledAddonIds={enabled ? [] : ["healthy"]}
          onReady={({ mode, snapshot }) => {
            if (throwOnReady) throw new Error("ready observer failed");
            setEvents((current) => [
              ...current,
              `ready:${mode}:${snapshot.mode}`,
            ]);
          }}
          onError={(error, { phase }) => {
            setEvents((current) => [
              ...current,
              `error:${phase}:${String(error)}`,
            ]);
            if (throwOnError) throw new Error("error observer failed");
          }}
        />
      )}
      <output aria-label="Ready events">{events.join(" | ")}</output>
    </div>
  );
}
const meta = {
  component: Console,
  render: function Render(args) {
    const [, updateArgs] = useArgs<LifecycleArgs>();
    return <ReadyEventsExample args={args} updateArgs={updateArgs} />;
  },
  args: { messages: [], terminalMessages: ["hello"] },
  argTypes: {
    terminalMessages: { control: "object", table: { category: "Data" } },
    disabledAddonIds: { control: false },
    valueDisplay: { control: false },
  },
} satisfies Meta<LifecycleArgs>;
export default meta;
type Story = StoryObj<typeof meta>;
export const ReadyEvents: Story = {};
