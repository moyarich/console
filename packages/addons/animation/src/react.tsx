import { createElement, type ReactNode, type CSSProperties } from "react";
import {
  consoleExtensionPoints,
  type ConsoleAddon,
  type ConsoleOutputEntryDecorator,
  type ConsoleOutputEntryDecoratorContext,
} from "@moyarich/console-core";
import { AnimatedEntry } from "./components/AnimatedEntry/AnimatedEntry";
import { AnimationSequence } from "./AnimationSequence";
import type { ConsoleAnimationOptions } from "./types";

export * from "./headless";
export { AnimatedEntry };
export interface ConsoleAnimationPresentationOptions {
  className?: string;
  style?: CSSProperties;
}

export const CONSOLE_ANIMATION_ADDON_ID = "@moyarich/console-addon-animation";

/** Registers opt-in entry animations without replacing links, ANSI, or value renderers. */
export function createConsoleAnimationAddon(
  options: ConsoleAnimationOptions & ConsoleAnimationPresentationOptions & {
    renderEntry?: (
      context: ConsoleOutputEntryDecoratorContext<ReactNode>,
      state: {
        id?: string;
        completed: Set<string>;
        sequence: AnimationSequence;
      },
    ) => ReactNode;
  } = {},
): ConsoleAddon {
  return {
    id: CONSOLE_ANIMATION_ADDON_ID,
    activate(host) {
      const completed = new Set<string>();
      const sequence = new AnimationSequence();
      const decorator: ConsoleOutputEntryDecorator<ReactNode> = {
        render(context) {
          const id =
            context.id === undefined
              ? undefined
              : context.mode + ":" + context.id;
          if (options.renderEntry)
            return options.renderEntry(context, { id, completed, sequence });
          return createElement(AnimatedEntry, {
            key: id ?? context.mode + ":" + context.index,
            id,
            index: context.index,
            completed,
            sequence,
            options,
            children: context.renderDefault(),
          });
        },
      };
      const registration = host.extensions.register(
        consoleExtensionPoints.outputEntryDecorator,
        decorator,
        { id: CONSOLE_ANIMATION_ADDON_ID },
      );
      host.scope.defer(() => registration.dispose());
      host.scope.defer(() => completed.clear());
      host.scope.defer(() => sequence.clear());
    },
  };
}
