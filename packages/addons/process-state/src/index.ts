import { createElement } from "react";
import {
  ConsoleProgressIndicator,
  type ConsoleProgressIndicatorOptions,
} from "./ProgressIndicator";
import {
  createConsoleProcessStateAddon as createHeadlessAddon,
  type ProcessStateController,
  type ProcessStateHeadlessOptions,
} from "./headless";
export * from "./headless";
export { ConsoleProgressIndicator };
export { resolveProcessStateMessages } from "./localization";
export type { ProcessStateTranslations } from "./localization";
export type { ConsoleProgressIndicatorOptions };

export interface ProcessStateAddonOptions extends ProcessStateHeadlessOptions {
  indicator?: boolean | ConsoleProgressIndicatorOptions;
}
export function createConsoleProcessStateAddon(
  options: ProcessStateController | ProcessStateAddonOptions = {},
) {
  if ("apply" in options) return createHeadlessAddon(options);
  const { indicator, ...headless } = options;
  return createHeadlessAddon({
    ...headless,
    renderIndicator:
      indicator === false
        ? undefined
        : (headless.renderIndicator ??
          (indicator
            ? (controller) =>
                createElement(ConsoleProgressIndicator, {
                  controller,
                  ...(typeof indicator === "object" ? indicator : {}),
                })
            : undefined)),
  });
}
