import {
  Console,
  useConsoleMessages,
  type ConsoleMessageModeProps,
} from "@moyarich/console";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

const method = "groupCollapsed" as const;
const description =
  "Emit a groupCollapsed entry and nested output using the proxy's group depth.";
const expected = "Request details";

function runExample(console: globalThis.Console) {
  console.groupCollapsed("Request details");
  console.log({ path: "/api/profile", status: 200 });
  console.groupEnd();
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

export const GroupCollapsed: Story = {
  name: "console.groupCollapsed",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(
      canvas.getByRole("button", {
        name: "Run console.groupCollapsed",
      }),
    );
    await expect(canvasElement).toHaveTextContent(expected);
  },
};
