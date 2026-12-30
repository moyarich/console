import { useMemo } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Console, type ConsoleMessageModeProps } from "@moyarich/console";
import type { ConsoleMessageData } from "@moyarich/console-core";
import { createConsoleMarkdownAddon } from "@moyarich/console-addon-markdown/react";

const GITHUB_STEP_SUMMARY = [
  "## GitHub Actions summary",
  "",
  "| Check | Result |",
  "| --- | --- |",
  "| Typecheck | ✅ |",
  "| Tests | ✅ |",
  "| Build | ✅ |",
  "",
  "### Notes",
  "",
  "- Package: `@moyarich/console`",
  "- Release mode: **patch**",
].join("\n");

const messages: ConsoleMessageData[] = [
  {
    id: "markdown-summary",
    method: "log",
    data: [GITHUB_STEP_SUMMARY],
    depth: 0,
  },
  {
    id: "plain-output",
    method: "log",
    data: ["Plain process note\nhttps://github.com/moyarich/console"],
    depth: 0,
  },
];

const meta = {
  component: Console,
  parameters: { layout: "centered" },
} satisfies Meta<ConsoleMessageModeProps>;

export default meta;
type Story = StoryObj<ConsoleMessageModeProps>;

function MarkdownAddonStory(args: ConsoleMessageModeProps) {
  const markdownAddon = useMemo(() => createConsoleMarkdownAddon(), []);
  const addons = useMemo(() => [markdownAddon], [markdownAddon]);

  return (
    <div style={{ width: 760, maxWidth: "90vw" }}>
      <Console {...args} addons={addons} />
    </div>
  );
}

export const GitHubStepSummary: Story = {
  render: (args) => <MarkdownAddonStory {...args} />,
  args: {
    messages,
    title: "Automatic Markdown",
    subtitle:
      "A GitHub-style summary renders as Markdown; the following URL stays plain.",
    style: { width: "100%", height: 420 },
  },
};
