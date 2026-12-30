import type { Meta, StoryObj } from "@storybook/react-vite";
import { Console, type ConsoleMessageModeProps } from "@moyarich/console";
import type { ConsoleMessageData } from "@moyarich/console-core";
import { createConsoleMarkdownAddon } from "@moyarich/console-addon-markdown/react";
import "@moyarich/console/styles.css";

const addons = [createConsoleMarkdownAddon()];
const samples = {
  tables: [
    "## GitHub Actions summary",
    "",
    "| Package | Current | Next | Status |",
    "| :--- | ---: | ---: | :---: |",
    "| console | 0.1.0 | 0.1.1 | ✅ |",
    "| markdown | 0.1.0 | 0.1.1 | ✅ |",
    "| very-long-package-name-for-overflow-testing | 0.1.0 | 0.1.1 | ⏳ |",
    "",
    "> Tables scroll horizontally in narrow containers.",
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
    values: [samples.tables],
    narrow: true,
  },
  argTypes: {
    values: { control: "object" },
    narrow: { control: "boolean" },
    messages: { control: false },
  },
} satisfies Meta<MarkdownArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TablesAndOverflow: Story = {};
