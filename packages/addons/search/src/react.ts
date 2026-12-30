import { createElement } from "react";
import type { AddonTranslations } from "./localization";
import {
  ConsoleSearchControls,
  type ConsoleSearchControlsOptions,
} from "./components/ConsoleSearchControls/ConsoleSearchControls";
import { ConsoleSearchHighlight } from "./components/ConsoleSearchHighlight/ConsoleSearchHighlight";
import {
  createConsoleSearchAddon as createHeadlessAddon,
  type ConsoleSearchHeadlessOptions,
} from "./headless";

export * from "./headless";
export { resolveAddonMessages as resolveConsoleSearchMessages } from "./localization";
export type { AddonTranslations as ConsoleSearchTranslations } from "./localization";
export { ConsoleSearchControls, ConsoleSearchHighlight };
export type { ConsoleSearchControlsOptions };

export interface ConsoleSearchAddonOptions extends ConsoleSearchHeadlessOptions {
  locale?: string;
  translations?: AddonTranslations;
  /** Disable the built-in search panel without disabling search. */
  controls?: boolean | ConsoleSearchControlsOptions;
  /** Disable match badges without disabling inline text highlights. */
  decoration?: boolean;
}

export function createConsoleSearchAddon(
  options: ConsoleSearchAddonOptions = {},
) {
  const { locale, translations, controls, decoration, ...headless } = options;
  return createHeadlessAddon({
    ...headless,
    renderControls:
      controls === false
        ? undefined
        : (headless.renderControls ??
          ((controller) =>
            createElement(ConsoleSearchControls, {
              controller,
              locale,
              translations,
              ...(typeof controls === "object" ? controls : {}),
            }))),
    renderDecoration:
      decoration === false
        ? undefined
        : (headless.renderDecoration ??
          ((controller, { index }) =>
            createElement(ConsoleSearchHighlight, { controller, index }))),
  });
}
