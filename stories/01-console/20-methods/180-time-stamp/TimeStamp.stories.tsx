import {
  Console,
  type ConsoleMessageModeProps,
} from "@moyarich/console";
import { useArgs } from "storybook/preview-api";
import { useStoryConsole } from "../../../../.storybook/use-story-console";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

const method = "timeStamp" as const;
const description =
  "timeStamp is accepted as a no-op by the proxy; it does not emit a console row.";
const expected = "After timestamp";

function runExample(console: globalThis.Console) {
  console.log("Before timestamp");
  console.timeStamp("timeline marker");
  console.log("After timestamp");
}

function ConsoleMethodStory({
  args,
  updateArgs,
}: {
  args: ConsoleMessageModeProps;
  updateArgs: (args: Partial<ConsoleMessageModeProps>) => void;
}) {
  const { console, clear } = useStoryConsole(
    args,
    updateArgs,
    `storybook-console-${method}`,
  );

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
      <Console {...args} onClear={clear} />
    </div>
  );
}

const meta = {
  component: Console,
  render: function Render(args) {
    const [, updateArgs] = useArgs<ConsoleMessageModeProps>();
    return <ConsoleMethodStory args={args} updateArgs={updateArgs} />;
  },
  args: { title: `console.${method}`, messages: [] },
  argTypes: { onClear: { control: false } },
} satisfies Meta<ConsoleMessageModeProps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TimeStamp: Story = {
  name: "console.timeStamp",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(
      canvas.getByRole("button", {
        name: "Run console.timeStamp",
      }),
    );
    await expect(canvasElement).toHaveTextContent(expected);
    await expect(canvasElement).not.toHaveTextContent("timeline marker");
  },
};
