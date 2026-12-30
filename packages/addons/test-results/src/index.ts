import { createElement } from "react";
import { TestResults, type TestResultsProps } from "./TestResults";
import {
  createTestResultsAddon as createHeadlessAddon,
  type TestResultsOptions,
} from "./headless";

export * from "./headless";
export { TestResults };
export type { TestResultsProps };

export interface ReactTestResultsOptions extends TestResultsOptions {
  panel?: false | Omit<TestResultsProps, "controller">;
}

export function createTestResultsAddon(options: ReactTestResultsOptions = {}) {
  const { panel, ...headless } = options;
  return createHeadlessAddon({
    ...headless,
    renderResults:
      panel === false
        ? undefined
        : (headless.renderResults ??
          (({ controller }) => createElement(TestResults, { ...panel, controller }))),
  });
}
