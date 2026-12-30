import { useMemo } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Console, type ConsoleMessageModeProps } from "@moyarich/console";
import type { ConsoleMessageData } from "@moyarich/console-core";
import { createConsoleFilteringAddon } from "@moyarich/console-addon-filtering/react";

const messages: ConsoleMessageData[] = [
  {
    id: "client-ready",
    method: "log",
    data: ["Application ready", { route: "/dashboard" }],
    depth: 0,
    source: "client",
  },
  {
    id: "api-request",
    method: "info",
    data: ["GET /api/projects", { status: 200, durationMs: 84 }],
    depth: 0,
    source: "api",
  },
  {
    id: "worker-cache",
    method: "warn",
    data: ["Cache nearing capacity", { usage: "86%" }],
    depth: 0,
    source: "worker",
  },
  {
    id: "api-error",
    method: "error",
    data: ["POST /api/projects failed", { status: 503 }],
    depth: 0,
    source: "api",
  },
  {
    id: "worker-debug",
    method: "debug",
    data: ["Retry scheduled", { attempt: 2 }],
    depth: 0,
    source: "worker",
  },
  {
    id: "host-hidden",
    method: "debug",
    data: ["Internal host diagnostic"],
    depth: 0,
    source: "client",
  },
];

const meta = {
  component: Console,
  parameters: { layout: "centered" },
} satisfies Meta<ConsoleMessageModeProps>;

export default meta;
type Story = StoryObj<ConsoleMessageModeProps>;

function FilteringAddonStory(args: ConsoleMessageModeProps) {
  const filteringAddon = useMemo(() => createConsoleFilteringAddon(), []);
  const addons = useMemo(() => [filteringAddon], [filteringAddon]);

  return (
    <div style={{ width: 760, maxWidth: "90vw" }}>
      <Console
        {...args}
        addons={addons}
        filter={({ message }) => message.id !== "host-hidden"}
      />
    </div>
  );
}

export const Default: Story = {
  render: (args) => <FilteringAddonStory {...args} />,
  args: {
    messages,
    title: "Filtered console",
    subtitle:
      "Method, text, and source filters compose with the host predicate.",
    style: { width: "100%", height: 320 },
  },
};
