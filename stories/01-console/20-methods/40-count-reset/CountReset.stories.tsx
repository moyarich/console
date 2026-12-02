import {
  Console,
  useConsoleMessages,
  type ConsoleMessageModeProps,
} from "@moyarich/console";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

const method = "countReset" as const;
const description =
  "Reset a named counter; its next count starts at one again.";
const expected = "requests: 1";

function runExample(console: globalThis.Console) {
  console.countReset("requests");
  console.count("requests");
  console.count("requests");
  console.countReset("requests");
  console.count("requests");
}

function ConsoleMethodStory(args: ConsoleMessageModeProps) {
  const { messages, console, clear } = useConsoleMessages({
    source: `storybook-console-${method}`,
    initialMessages: [],
  });

  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 960, margin: "0 auto" }}>
      <p style={{ margin: 0 }}>{description}</p>
      <div className="story-toolbar">
        <button
          className="story-button"
          type="button"
          onClick={() => runExample(console)}
        >
          Run console.{method}
        </button>
      </div>
      <Console
        {...args}
        messages={messages}
        onClear={clear}
      />
    </div>
  );
}

const meta = {
  component: Console,
  render: (args) => <ConsoleMethodStory {...args} />,
  args: { title: `console.${method}` },
  argTypes: { messages: { control: false }, onClear: { control: false } },
} satisfies Meta<ConsoleMessageModeProps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CountReset: Story = {
  name: "console.countReset",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(
      canvas.getByRole("button", {
        name: "Run console.countReset",
      }),
    );
    await expect(canvasElement).toHaveTextContent(expected);
  },
};
