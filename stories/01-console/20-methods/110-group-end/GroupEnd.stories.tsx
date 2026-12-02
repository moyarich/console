import {
  Console,
  type ConsoleMessageModeProps,
} from "@moyarich/console";
import { useArgs } from "storybook/preview-api";
import { useStoryConsole } from "../../../../.storybook/use-story-console";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

const method = "groupEnd" as const;
const description =
  "End the current group so subsequent messages return to the parent depth.";
const expected = "Back at root";

function runExample(console: globalThis.Console) {
  console.group("Outer");
  console.group("Inner");
  console.log("Inside inner group");
  console.groupEnd();
  console.log("Back in outer group");
  console.groupEnd();
  console.log("Back at root");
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

export const GroupEnd: Story = {
  name: "console.groupEnd",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(
      canvas.getByRole("button", {
        name: "Run console.groupEnd",
      }),
    );
    await expect(canvasElement).toHaveTextContent(expected);
  },
};
