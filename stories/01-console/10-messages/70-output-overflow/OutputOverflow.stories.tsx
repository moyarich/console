import { useState } from "react";
import { useArgs } from "storybook/preview-api";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Console, type ConsoleMessageModeProps } from "@moyarich/console";
import type { ConsoleMessageData } from "@moyarich/console-core";

const longLine = `Build output: ${"packages/console/src/components/Console.tsx ".repeat(12)}`;
const messages: ConsoleMessageData[] = [
  {
    id: "long-line",
    method: "log",
    depth: 0,
    data: [longLine, { command: longLine, status: "complete" }],
  },
];

type OverflowArgs = Omit<
  ConsoleMessageModeProps,
  | "mode"
  | "messages"
  | "output"
  | "error"
  | "onMessagesChange"
  | "filter"
  | "messageRenderers"
>;

function OutputOverflowExample({
  args,
  setOutputOverflow,
}: {
  args: OverflowArgs;
  setOutputOverflow: (value: "wrap" | "scroll") => void;
}) {
  const outputOverflow = args.outputOverflow ?? "wrap";
  const [terminal, setTerminal] = useState(false);
  return (
    <div style={{ display: "grid", gap: 12, width: "100%", maxWidth: 600 }}>
      <label>
        Long lines{" "}
        <select
          className="story-select"
          value={outputOverflow}
          onChange={(event) =>
            setOutputOverflow(event.target.value as "wrap" | "scroll")
          }
        >
          <option value="wrap">Wrap</option>
          <option value="scroll">Horizontal scroll</option>
        </select>
      </label>
      <label>
        <input
          className="story-input"
          type="checkbox"
          checked={terminal}
          onChange={(event) => setTerminal(event.target.checked)}
        />
        Terminal output
      </label>
      <p>Both modes preserve the complete output, including object previews.</p>
      {terminal ? (
        <Console {...args} mode="terminal" messages={[longLine]} />
      ) : (
        <Console {...args} messages={messages} />
      )}
    </div>
  );
}
const meta = {
  component: Console,
  render: function Render(args) {
    const [, updateArgs] = useArgs<OverflowArgs>();
    return (
      <OutputOverflowExample
        args={args}
        setOutputOverflow={(outputOverflow) => updateArgs({ outputOverflow })}
      />
    );
  },
  args: { outputOverflow: "wrap", style: { width: "100%", height: 360 } },
  parameters: { controls: { exclude: ["messages"] } },
} satisfies Meta<OverflowArgs>;
export default meta;
type Story = StoryObj<typeof meta>;
export const OutputOverflow: Story = {};
