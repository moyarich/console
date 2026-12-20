import { useMemo, useState } from "react";
import { useArgs } from "storybook/preview-api";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Console, type ConsoleMessageModeProps } from "@moyarich/console";
import type { ConsoleMessageData } from "@moyarich/console-core";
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

function MemoryExample({
  args,
  updateArgs,
}: {
  args: ConsoleMessageModeProps;
  updateArgs: (args: Partial<ConsoleMessageModeProps>) => void;
}) {
  const [records, setRecords] = useState<readonly ConsolePersistenceRecord[]>(
    [],
  );
  const messages = args.messages ?? initialMessages;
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
    updateArgs({
      messages: [
        ...messages,
        {
          id: `event-${messages.length}`,
          method: "log",
          depth: 0,
          data: [`Persisted message ${messages.length + 1}`],
        },
      ],
    });

  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 800 }}>
      <button className="story-button" type="button" onClick={add}>
        Log event
      </button>
      <Console {...args} addons={[addon]} />
      <button
        className="story-button"
        type="button"
        onClick={() => void addon.persistence.flush()}
      >
        Flush
      </button>
      <pre aria-label="Persisted JSON">{JSON.stringify(records, null, 2)}</pre>
    </div>
  );
}
const meta = {
  component: Console,
  render: function Render(args) {
    const [, updateArgs] = useArgs<ConsoleMessageModeProps>();
    return <MemoryExample args={args} updateArgs={updateArgs} />;
  },
  args: { messages: initialMessages },
} satisfies Meta<ConsoleMessageModeProps>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Memory: Story = {};
