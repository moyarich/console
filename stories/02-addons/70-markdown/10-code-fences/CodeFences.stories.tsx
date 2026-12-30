import type { Meta, StoryObj } from "@storybook/react-vite";
import { Console, type ConsoleMessageModeProps } from "@moyarich/console";
import type { ConsoleMessageData } from "@moyarich/console-core";
import { createConsoleMarkdownAddon } from "@moyarich/console-addon-markdown/react";
import "@moyarich/console/styles.css";

const addons = [createConsoleMarkdownAddon()];
const samples = {
  code: [
    "## Code fences",
    "",
    "```tsx",
    "export function Greeting({ name }: { name: string }) {",
    "  return <strong>Hello, {name}!</strong>;",
    "}",
    "```",
    "",
    "```bash",
    "npm run typecheck && npm test",
    "```",
    "",
    "A very long line stays scrollable:",
    "",
    "```text",
    "0123456789".repeat(18),
    "```",
  ].join("\n"),
};

function messages(...values: string[]): ConsoleMessageData[] {
  return values.map((value, index) => ({
    id: `markdown-story-${index}`,
    method: "log",
    data: [value],
    depth: 0,
  }));
}

type MarkdownArgs = ConsoleMessageModeProps & {
  values: string[];
  narrow?: boolean;
};

function MarkdownStory({ values, narrow = false, ...args }: MarkdownArgs) {
  return (
    <div style={{ width: "100%", maxWidth: narrow ? 400 : 900 }}>
      <Console {...args} messages={messages(...values)} addons={addons} />
    </div>
  );
}

const meta = {
  component: Console,
  render: (args) => <MarkdownStory {...args} />,
  args: {
    title: "Markdown addon",
    subtitle: "GFM inside structured console messages",
    style: { height: 540, width: "100%", minWidth: 0 },
    values: [samples.code],
  },
  argTypes: {
    values: { control: "object" },
    narrow: { control: "boolean" },
    messages: { control: false },
  },
} satisfies Meta<MarkdownArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CodeFences: Story = {};
