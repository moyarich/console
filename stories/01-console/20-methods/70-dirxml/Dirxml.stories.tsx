import {
  Console,
  type ConsoleMessageModeProps,
} from "@moyarich/console";
import { useArgs } from "storybook/preview-api";
import { useStoryConsole } from "../../../../.storybook/use-story-console";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

const method = "dirxml" as const;
const description =
  "The console proxy maps dirxml to the object inspector (dir).";
const expected = "tagName";

function runExample(console: globalThis.Console) {
  console.dirxml({
    tagName: "SECTION",
    children: [{ tagName: "H1", textContent: "Welcome" }],
  });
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

export const Dirxml: Story = {
  name: "console.dirxml",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(
      canvas.getByRole("button", {
        name: "Run console.dirxml",
      }),
    );
    await expect(canvasElement).toHaveTextContent(expected);
  },
};
