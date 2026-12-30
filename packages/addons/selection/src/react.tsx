import { SelectedMessageIndicator, type SelectedMessageIndicatorOptions } from "./components/SelectedMessageIndicator/SelectedMessageIndicator";
import {
  createConsoleSelectionAddon as createHeadlessAddon,
  type ConsoleSelectionHeadlessOptions,
} from "./headless";
export * from "./headless";
export { SelectedMessageIndicator };
export type { SelectedMessageIndicatorOptions };

export interface ConsoleSelectionAddonOptions extends ConsoleSelectionHeadlessOptions {
  decoration?: boolean;
  indicator?: SelectedMessageIndicatorOptions;
}

export function createConsoleSelectionAddon(
  options: ConsoleSelectionAddonOptions = {},
) {
  return createHeadlessAddon({
    ...options,
    messageAction: options.messageAction !== false,
    renderDecoration:
      options.decoration === false
        ? undefined
        : (options.renderDecoration ??
          (() => (
            <SelectedMessageIndicator
              locale={options.locale}
              translations={options.translations}
              {...options.indicator}
            />
          ))),
  });
}
