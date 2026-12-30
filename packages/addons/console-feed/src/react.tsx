export { resolveAddonMessages } from "./localization";
export type { AddonTranslations } from "./localization";
import {
  consoleExtensionPoints,
  type ConsoleAddon,
  type ConsoleOutputRenderer,
} from "@moyarich/console-core";
import type { ConsoleMessageData } from "@moyarich/console-core";
import { ConsoleFeed, type ConsoleFeedOptions } from "./ConsoleFeed";
import "./ConsoleFeed.css";

export const CONSOLE_FEED_ADDON_ID = "@moyarich/console-addon-console-feed";

/** A removable output renderer; source messages are never modified. */
export const consoleFeedOutputRenderer: ConsoleOutputRenderer = {
  mode: "console",
  render(context) {
    if (context.mode !== "console") return undefined;
    return <ConsoleFeed messages={context.messages} />;
  },
};

export function createConsoleFeedAddon(
  options: ConsoleFeedOptions & {
    render?: ConsoleOutputRenderer["render"];
  } = {},
): ConsoleAddon {
  return {
    id: CONSOLE_FEED_ADDON_ID,
    activate(host) {
      host.extensions.register(
        consoleExtensionPoints.outputRenderer,
        {
          ...consoleFeedOutputRenderer,
          render(context) {
            if (context.mode !== "console") return undefined;
            if (options.render) return options.render(context);
            return (
              <ConsoleFeed
                messages={context.messages}
                {...options}
              />
            );
          },
        },
        {
          id: `${CONSOLE_FEED_ADDON_ID}:output-renderer`,
        },
      );
    },
  };
}

export { ConsoleFeed } from "./ConsoleFeed";
export type { ConsoleFeedOptions, ConsoleFeedEntryContext } from "./ConsoleFeed";
export { formatConsoleFeedValue } from "./formatConsoleFeedValue";
export type { ConsoleMessageData };
