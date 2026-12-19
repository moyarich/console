import { useMemo } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Console, type ConsoleMessageModeProps } from "@moyarich/console";
import type { ConsoleMessageData } from "@moyarich/console-core";
import { createConsoleDataExportAddon } from "@moyarich/console-addon-data-export";

const messages: ConsoleMessageData[] = [
  {
    id: "request",
    method: "log",
    depth: 0,
    data: ["Request complete", { status: 200, durationMs: 84 }],
    source: "preview:api-client",
  },
  {
    id: "warning",
    method: "warn",
    depth: 0,
    data: ["Cache nearing capacity", { usage: "86%" }],
    source: "preview:cache",
  },
];

const meta = {
  component: Console,
  parameters: { layout: "centered" },
} satisfies Meta<ConsoleMessageModeProps>;

export default meta;
type Story = StoryObj<ConsoleMessageModeProps>;

function StructuredDataExportStory(args: ConsoleMessageModeProps) {
  const addons = useMemo(
    () => [createConsoleDataExportAddon({ fileName: "structured-console" })],
    [],
  );

  return <Console {...args} addons={addons} />;
}

export const Structured: Story = {
  render: (args) => <StructuredDataExportStory {...args} />,
  args: {
    messages,
    title: "Structured output export",
    subtitle: "Export underlying ConsoleMessageData.",
    style: { width: 760, maxWidth: "90vw", height: 280 },
  },
};
