import { useMemo } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Console, type ConsoleMessageModeProps } from "@moyarich/console";
import type { ConsoleMessageData } from "@moyarich/console-core";
import { createConsoleDiagnosticsAddon } from "@moyarich/console-addon-diagnostics";

const messages: ConsoleMessageData[] = [
  {
    id: "request",
    method: "log",
    depth: 0,
    data: ["Request complete", { status: 200, durationMs: 84 }],
    source: "preview:api-client",
  },
];

const meta = {
  component: Console,
  parameters: { layout: "centered" },
} satisfies Meta<ConsoleMessageModeProps>;

export default meta;
type Story = StoryObj<ConsoleMessageModeProps>;

function StructuredDiagnosticsStory(args: ConsoleMessageModeProps) {
  const addons = useMemo(() => [createConsoleDiagnosticsAddon()], []);

  return <Console {...args} addons={addons} />;
}

export const Structured: Story = {
  render: (args) => <StructuredDiagnosticsStory {...args} />,
  args: {
    messages,
    title: "Structured diagnostics",
    subtitle: "Inspect retained and visible logical message data.",
    style: { width: 760, maxWidth: "90vw", height: 280 },
  },
};
