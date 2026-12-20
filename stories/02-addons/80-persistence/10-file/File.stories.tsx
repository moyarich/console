import { useMemo, useState } from "react";
import { useArgs } from "storybook/preview-api";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Console, type ConsoleMessageModeProps } from "@moyarich/console";
import type { ConsoleMessageData } from "@moyarich/console-core";
import {
  createConsolePersistenceAddon,
  stringifyConsolePersistenceRecord,
} from "@moyarich/console-addon-persistence";

const initialMessages: ConsoleMessageData[] = [
  {
    id: "file-welcome",
    method: "info",
    depth: 0,
    data: ["Persistence example ready"],
  },
  {
    id: "file-sample",
    method: "log",
    depth: 0,
    data: ["Initial sample message"],
  },
];

function FileExample({
  args,
  updateArgs,
}: {
  args: ConsoleMessageModeProps;
  updateArgs: (args: Partial<ConsoleMessageModeProps>) => void;
}) {
  const messages = args.messages ?? initialMessages;
  const [status, setStatus] = useState(
    "Records append to logs/persistence/events.ndjson in local Storybook.",
  );
  const addon = useMemo(
    () =>
      createConsolePersistenceAddon({
        batchSize: 1,
        flushInterval: 0,
        onError: (error) => setStatus(String(error)),
        adapters: [
          {
            async write(records) {
              const response = await fetch(
                "/__storybook_persistence/events.ndjson",
                {
                  method: "POST",
                  headers: { "Content-Type": "application/x-ndjson" },
                  body: records.map(stringifyConsolePersistenceRecord).join(""),
                },
              );
              if (!response.ok)
                throw new Error(
                  `Log write failed: ${response.status}. Run local Storybook to enable the file endpoint.`,
                );
              setStatus(
                `Wrote ${records.length} record(s) to logs/persistence/events.ndjson`,
              );
            },
          },
        ],
      }),
    [],
  );
  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 800 }}>
      <button
        className="story-button"
        type="button"
        onClick={() =>
          updateArgs({
            messages: [
              ...messages,
              {
                id: `file-${messages.length}`,
                method: "log",
                depth: 0,
                data: [`File event ${messages.length + 1}`],
              },
            ],
          })
        }
      >
        Write file log
      </button>
      <Console {...args} addons={[addon]} />
      <p role="status">{status}</p>
    </div>
  );
}
const meta = {
  component: Console,
  render: function Render(args) {
    const [, updateArgs] = useArgs<ConsoleMessageModeProps>();
    return <FileExample args={args} updateArgs={updateArgs} />;
  },
  args: { messages: initialMessages },
} satisfies Meta<ConsoleMessageModeProps>;
export default meta;
type Story = StoryObj<typeof meta>;
export const File: Story = {};
