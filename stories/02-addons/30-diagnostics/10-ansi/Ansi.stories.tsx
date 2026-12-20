import { useMemo } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Console, type ConsoleTerminalModeProps } from "@moyarich/console";
import type { ConsoleProcessOutputProcessor } from "@moyarich/console-core";
import { createConsoleDiagnosticsAddon } from "@moyarich/console-addon-diagnostics";

const messages = ["Progress 10%\r", "Progress 60%\r", "Progress 100%\n"];

const processors: ConsoleProcessOutputProcessor[] = [
  {
    id: "storybook-diagnostics-transform",
    process({ output }) {
      if (!output.data.includes("Progress 100%")) return;
      return {
        data: output.data.replace("Progress 100%", "Build complete"),
        metadata: { phase: "build", complete: true },
      };
    },
  },
];

const meta = {
  component: Console,
  parameters: { layout: "centered" },
} satisfies Meta<ConsoleTerminalModeProps>;

export default meta;
type Story = StoryObj<ConsoleTerminalModeProps>;

function AnsiDiagnosticsStory(args: ConsoleTerminalModeProps) {
  const addons = useMemo(() => [createConsoleDiagnosticsAddon()], []);

  return <Console {...args} processors={processors} addons={addons} />;
}

export const Ansi: Story = {
  render: (args) => <AnsiDiagnosticsStory {...args} />,
  args: {
    mode: "terminal",
    messages,
    title: "ANSI diagnostics",
    subtitle:
      "Inspect raw, normalized, and processor-resolved output separately.",
    style: { width: 760, maxWidth: "90vw", height: 280 },
  },
};
