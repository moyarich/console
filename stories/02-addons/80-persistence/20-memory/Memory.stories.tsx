import { useMemo, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Console,
  useConsoleMessages,
  type ConsoleMessageData,
  type ConsoleMessageModeProps,
} from "@moyarich/console";
import {
  createConsolePersistenceAddon,
  type ConsolePersistenceRecord,
} from "@moyarich/console-addon-persistence";

const initialMessages: ConsoleMessageData[] = [
  {
    id: "memory-welcome",
    method: "info",
    depth: 0,
    data: ["Persistence example ready"],
  },
  {
    id: "memory-sample",
    method: "log",
    depth: 0,
    data: ["Initial sample message"],
  },
];

function MemoryExample(args: ConsoleMessageModeProps) {
  const [records, setRecords] = useState<readonly ConsolePersistenceRecord[]>(
    [],
  );
  const { messages, events } = useConsoleMessages({ initialMessages });
  const addon = useMemo(
    () =>
      createConsolePersistenceAddon({
        batchSize: 1,
        flushInterval: 0,
        adapters: [
          {
            write(batch) {
              setRecords((current) => [...current, ...batch]);
            },
          },
        ],
      }),
    [],
  );

  const add = () =>
    events.emit("message", {
      id: `event-${messages.length}`,
      method: "log",
      depth: 0,
      data: [`Persisted message ${messages.length + 1}`],
    });

  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 800 }}>
      <button className="story-button" type="button" onClick={add}>
        Log event
      </button>
      <Console {...args} messages={messages} addons={[addon]} />
      <button className="story-button" type="button" onClick={() => void addon.persistence.flush()}>
        Flush
      </button>
      <pre aria-label="Persisted JSON">{JSON.stringify(records, null, 2)}</pre>
    </div>
  );
}
const meta = {
  component: Console,
  render: (args) => <MemoryExample {...args} />,
  argTypes: { messages: { control: false } },
} satisfies Meta<ConsoleMessageModeProps>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Memory: Story = {};
