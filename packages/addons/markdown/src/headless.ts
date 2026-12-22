import {
  consoleExtensionPoints,
  type ConsoleAddon,
  type ConsoleValueRenderer,
  type ConsoleValueRendererContext,
} from "@moyarich/console-core";
import { hasMarkdown } from "./hasMarkdown";
export { hasMarkdown };

export const CONSOLE_MARKDOWN_ADDON_ID = "@moyarich/console-addon-markdown";

export interface ConsoleMarkdownHeadlessOptions {
  render: (text: string, context: ConsoleValueRendererContext) => unknown;
}

export function createConsoleMarkdownValueRenderer(
  options: ConsoleMarkdownHeadlessOptions,
): ConsoleValueRenderer {
  return {
    type: "string",
    match: ({ value }) => typeof value === "string" && hasMarkdown(value),
    render: (context) =>
      typeof context.value === "string"
        ? options.render(context.value, context)
        : undefined,
  };
}

export function createConsoleMarkdownAddon(
  options: ConsoleMarkdownHeadlessOptions,
): ConsoleAddon {
  return {
    id: CONSOLE_MARKDOWN_ADDON_ID,
    activate(host) {
      host.extensions.register(
        consoleExtensionPoints.valueRenderer,
        createConsoleMarkdownValueRenderer(options),
        {
          id: `${CONSOLE_MARKDOWN_ADDON_ID}:value-renderer`,
        },
      );
    },
  };
}
