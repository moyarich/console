import { Console, type ConsoleTerminalModeProps } from "@moyarich/console";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useArgs } from "storybook/preview-api";

const initialMessages = [
  "First line\n",
  "Second line\n",
  "\u001b[32mTask complete\u001b[0m\n",
];

const meta = {
  component: Console,
  args: {
    mode: "terminal",
    onClear: () => undefined,
    style: { height: 360, minHeight: 240, maxHeight: 640 },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<ConsoleTerminalModeProps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ClearAndRestore: Story = {
  render: function Render(args) {
    const [, updateArgs] = useArgs<ConsoleTerminalModeProps>();
    return (
      <div style={{ display: "grid", gap: 12 }}>
        <button
          className="story-button"
          type="button"
          onClick={() => updateArgs({ messages: initialMessages })}
        >
          Restore output
        </button>
        <Console {...args} onClear={() => updateArgs({ messages: [] })} />
      </div>
    );
  },
  argTypes: { onClear: { control: false } },
  args: {
    title: "Clear and restore",
    subtitle: "Use the header actions menu to clear the output",
    emptyMessage: "Output cleared. Restore it with the button above.",
    messages: initialMessages,
  },
};
