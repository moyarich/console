import { Console, type ConsoleMessageModeProps } from "@moyarich/console";
import { useArgs } from "storybook/preview-api";
import { useStoryConsole } from "../../../../.storybook/use-story-console";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

const method = "clear" as const;
const description =
  "Clear the seeded output through console.clear. Restore it to try again.";
const expected = "No console output yet.";

function runExample(console: globalThis.Console) {
  console.clear();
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
        <button
          className="story-button"
          type="button"
          onClick={() => console.log("Output to clear")}
        >
          Restore output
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
  args: {
    title: `console.${method}`,
    messages: [{ method: "log", data: ["Output to clear"], depth: 0 }],
  },
  argTypes: { onClear: { control: false } },
} satisfies Meta<ConsoleMessageModeProps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Clear: Story = {
  name: "console.clear",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(
      canvas.getByRole("button", {
        name: "Run console.clear",
      }),
    );
    await expect(canvasElement).toHaveTextContent(expected);
    await expect(canvasElement).not.toHaveTextContent("Output to clear");
  },
};
