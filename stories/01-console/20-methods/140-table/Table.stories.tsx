import {
  Console,
  type ConsoleMessageModeProps,
} from "@moyarich/console";
import { useArgs } from "storybook/preview-api";
import { useStoryConsole } from "../../../../.storybook/use-story-console";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

const method = "table" as const;
const description = "Compare records in a table using selected columns.";
const expected = "healthy";

function runExample(console: globalThis.Console) {
  console.table(
    [
      { name: "API", status: "healthy", port: 3000 },
      { name: "Worker", status: "idle", port: 3001 },
    ],
    ["name", "status"],
  );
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

export const Table: Story = {
  name: "console.table",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(
      canvas.getByRole("button", {
        name: "Run console.table",
      }),
    );
    await expect(canvasElement).toHaveTextContent(expected);
  },
};
