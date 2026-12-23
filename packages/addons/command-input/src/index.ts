import { createElement } from "react";
import { CommandInput, type CommandInputProps } from "./CommandInput";
import {
  createCommandInputAddon as createHeadlessAddon,
  type CommandInputOptions,
} from "./headless";

export * from "./headless";
export { CommandInput };
export type { CommandInputProps };

export interface ReactCommandInputOptions extends CommandInputOptions {
  input?: false | Omit<CommandInputProps, "controller">;
}

export function createCommandInputAddon(options: ReactCommandInputOptions) {
  const { input, ...headless } = options;
  return createHeadlessAddon({
    ...headless,
    renderInput:
      input === false
        ? undefined
        : (headless.renderInput ??
          (({ controller }) => createElement(CommandInput, { ...input, controller }))),
  });
}
