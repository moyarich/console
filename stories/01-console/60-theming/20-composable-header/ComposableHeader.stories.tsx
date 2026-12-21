import type { CSSProperties } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { Console } from "@moyarich/console";
import {
  consoleExtensionPoints,
  type ConsoleAddon,
} from "@moyarich/console-core";

const onAddonAction = fn();
const addon: ConsoleAddon = {
  id: "example.workspace-toolbar",
  activate(host) {
    host.extensions.register(consoleExtensionPoints.panelElement, {
      id: "example.runtime",
      placement: "header-start",
      render: () => <span>JavaScript</span>,
    });
    host.extensions.register(consoleExtensionPoints.panelElement, {
      id: "example.status",
      placement: "header-end",
      render: ({ hasMessages }) => (
        <span>{hasMessages ? "Ready" : "Empty"}</span>
      ),
    });
    host.extensions.register(consoleExtensionPoints.panelAction, {
      id: "example.export",
      label: "Export example",
      onSelect: onAddonAction,
    });
  },
};
const meta = { component: Console } satisfies Meta<typeof Console>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ComposableHeader: Story = {
  args: {
    title: "Runtime console",
    outputLabel: "Runtime output",
    messages: [{ method: "log", depth: 0, data: ["Application ready"] }],
    addons: [addon],
    header: ({ start, end, actions }) => (
      <>
        <strong>Output</strong>
        {start}
        {end}
        {actions}
      </>
    ),
    style: {
      "--mr-console-panel-header-padding": "2px 8px",
      "--mr-console-panel-header-gap": "6px",
      "--mr-console-panel-control-size": "28px",
      "--mr-console-entry-padding-block": "2px",
      "--mr-console-entry-padding-inline": "8px",
    } as CSSProperties,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.queryByRole("heading", { name: "Runtime console" }),
    ).not.toBeInTheDocument();
    await expect(
      canvas.getByRole("log", { name: "Runtime output" }),
    ).toBeVisible();
    await expect(canvas.getByText("JavaScript", { exact: true })).toBeVisible();
    await expect(canvas.getByText("Ready", { exact: true })).toBeVisible();
    const action = canvas.getByRole("button", { name: /actions/i });
    await expect(action).toBeVisible();
    await expect(getComputedStyle(action).width).toBe("28px");
    await userEvent.click(action);
    await userEvent.click(
      canvas.getByRole("button", { name: "Export example" }),
    );
    await expect(onAddonAction).toHaveBeenCalled();
  },
};
