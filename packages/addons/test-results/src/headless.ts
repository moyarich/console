import {
  consoleExtensionPoints,
  createConsoleServiceToken,
  type ConsoleAddon,
  type ConsolePanelElementContext,
  type ConsolePanelElementPlacement,
} from "@moyarich/console-core";

export type TestStatus = "pending" | "running" | "passed" | "failed" | "skipped";

export interface TestResult {
  readonly id: string;
  readonly name: string;
  readonly status: TestStatus;
  readonly durationMs?: number;
  readonly input?: string;
  readonly expected?: string;
  readonly actual?: string;
  readonly error?: string;
}

export interface TestResultsSnapshot {
  readonly results: readonly TestResult[];
  readonly counts: Readonly<Record<TestStatus, number>>;
}

export interface TestResultsController {
  getState(): TestResultsSnapshot;
  subscribe(listener: () => void): () => void;
  setResults(results: readonly TestResult[]): void;
  upsert(result: TestResult): void;
  clear(): void;
}

export function createTestResultsController(
  initialResults: readonly TestResult[] = [],
): TestResultsController {
  function snapshot(results: readonly TestResult[]): TestResultsSnapshot {
    const unique = [...new Map(results.map((result) => [result.id, { ...result }])).values()];
    const counts: Record<TestStatus, number> = {
      pending: 0,
      running: 0,
      passed: 0,
      failed: 0,
      skipped: 0,
    };
    for (const result of unique) {
      counts[result.status] += 1;
    }
    return { results: unique, counts };
  }

  let state = snapshot(initialResults);
  const listeners = new Set<() => void>();
  function setResults(results: readonly TestResult[]) {
    state = snapshot(results);
    for (const listener of listeners) listener();
  }

  return {
    getState: () => state,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    setResults,
    upsert(result) {
      const index = state.results.findIndex((existing) => existing.id === result.id);
      if (index < 0) {
        setResults([...state.results, result]);
        return;
      }
      const results = [...state.results];
      results[index] = result;
      setResults(results);
    },
    clear() {
      setResults([]);
    },
  };
}

export interface TestResultsOptions {
  controller?: TestResultsController;
  placement?: ConsolePanelElementPlacement;
  renderResults?: (context: ConsolePanelElementContext & {
    controller: TestResultsController;
  }) => unknown;
}

export const consoleTestResultsService =
  createConsoleServiceToken<TestResultsController>("console.testResults");

export function createTestResultsAddon(options: TestResultsOptions = {}):
  ConsoleAddon & { controller: TestResultsController } {
  const controller = options.controller ?? createTestResultsController();
  return {
    id: "console.testResults",
    controller,
    activate(host) {
      host.services.provide(consoleTestResultsService, controller);
      const render = options.renderResults;
      if (render) {
        host.extensions.register(consoleExtensionPoints.panelElement, {
          id: "console.testResults:panel",
          placement: options.placement ?? "footer",
          render: (context) => render({ ...context, controller }),
        });
      }
    },
  };
}
