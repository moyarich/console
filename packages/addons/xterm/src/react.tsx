export { resolveAddonMessages } from "./localization";
export type { AddonTranslations } from "./localization";
import {
  consoleExtensionPoints,
  type ConsoleAddon,
  type ConsoleOutputRenderer,
} from "@moyarich/console-core";
import { XtermOutput, type XtermOutputOptions } from "./XtermOutput";

export const CONSOLE_XTERM_ADDON_ID = "@moyarich/console-addon-xterm";

export const xtermOutputRenderer: ConsoleOutputRenderer = {
  mode: "terminal",
  render(context) {
    if (context.mode !== "terminal") return undefined;
    return <XtermOutput entries={context.entries} />;
  },
};

export function createConsoleXtermAddon(
  options: XtermOutputOptions & {
    render?: ConsoleOutputRenderer["render"];
  } = {},
): ConsoleAddon {
  return {
    id: CONSOLE_XTERM_ADDON_ID,
    activate(host) {
      host.extensions.register(
        consoleExtensionPoints.outputRenderer,
        {
          ...xtermOutputRenderer,
          render(context) {
            if (context.mode !== "terminal") return undefined;
            if (options.render) return options.render(context);
            return (
              <XtermOutput
                entries={context.entries}
                {...options}
              />
            );
          },
        },
        {
          id: `${CONSOLE_XTERM_ADDON_ID}:output-renderer`,
        },
      );
    },
  };
}

export { XtermOutput } from "./XtermOutput";
export type { XtermOutputOptions } from "./XtermOutput";
export { isAppendOnly, observeTerminalSize, synchronizeTerminalOutput } from "./terminalOutput";
