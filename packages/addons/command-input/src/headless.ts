import {
  consoleExtensionPoints,
  createConsoleServiceToken,
  type ConsoleAddon,
  type ConsolePanelElementContext,
  type ConsolePanelElementPlacement,
} from "@moyarich/console-core";

export interface CommandContext {
  readonly signal: AbortSignal;
}

export interface CommandInputOptions {
  /** Application-owned execution callback. The addon never evaluates commands. */
  onSubmit: (command: string, context: CommandContext) => void | Promise<void>;
  onError?: (error: unknown) => void;
  /** Maximum number of stored commands. Set to zero to disable history. */
  historyLimit?: number;
  initialHistory?: readonly string[];
  onHistoryChange?: (history: readonly string[]) => void;
  initialValue?: string;
  onValueChange?: (value: string) => void;
  /** Synchronous suggestions for the current input; return complete commands. */
  complete?: (value: string) => readonly string[];
  placement?: ConsolePanelElementPlacement;
  renderInput?: (context: CommandInputRenderContext) => unknown;
}

export interface CommandInputRenderContext extends ConsolePanelElementContext {
  readonly controller: CommandInputController;
}

export interface CommandInputState {
  readonly value: string;
  readonly history: readonly string[];
  readonly running: boolean;
}

export interface CommandInputController {
  getState(): CommandInputState;
  subscribe(listener: () => void): () => void;
  setValue(value: string): void;
  setHistory(history: readonly string[]): void;
  clearHistory(): void;
  previous(): void;
  next(): void;
  getCompletions(): readonly string[];
  submit(): Promise<void>;
  cancel(): void;
}

export const consoleCommandInputService =
  createConsoleServiceToken<CommandInputController>("console.commandInput");

export function createCommandInputAddon(
  options: CommandInputOptions,
): ConsoleAddon & { controller: CommandInputController } {
  const limit = options.historyLimit ?? 100;
  if (!Number.isSafeInteger(limit) || limit < 0) {
    throw new RangeError("historyLimit must be a nonnegative integer.");
  }

  const restrictHistory = (history: readonly string[]) =>
    limit === 0 ? [] : history.slice(-limit);

  let state: CommandInputState = {
    value: options.initialValue ?? "",
    history: restrictHistory(options.initialHistory ?? []),
    running: false,
  };
  let active: AbortController | undefined;
  let cursor = state.history.length;
  let draft = state.value;
  const listeners = new Set<() => void>();

  function update(patch: Partial<CommandInputState>) {
    state = { ...state, ...patch };
    for (const listener of listeners) listener();
    if (patch.value !== undefined) options.onValueChange?.(patch.value);
    if (patch.history !== undefined) options.onHistoryChange?.(patch.history);
  }

  const controller: CommandInputController = {
    getState: () => state,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    setValue(value) {
      cursor = state.history.length;
      draft = value;
      update({ value });
    },
    setHistory(history) {
      const next = restrictHistory(history);
      cursor = next.length;
      draft = state.value;
      update({ history: next });
    },
    clearHistory() {
      controller.setHistory([]);
    },
    previous() {
      if (cursor === state.history.length) draft = state.value;
      if (cursor > 0) {
        cursor--;
        update({ value: state.history[cursor] ?? "" });
      }
    },
    next() {
      if (cursor < state.history.length) {
        cursor++;
        update({ value: state.history[cursor] ?? draft });
      }
    },
    getCompletions() {
      return [...new Set(options.complete?.(state.value) ?? [])].filter(
        (candidate) => candidate.length > 0 && candidate !== state.value,
      );
    },
    async submit() {
      const command = state.value;
      if (active || !command.trim()) return;
      const execution = new AbortController();
      active = execution;
      const history = restrictHistory([...state.history, command]);
      cursor = history.length;
      draft = "";
      try {
        update({ value: "", history, running: true });
        await options.onSubmit(command, { signal: execution.signal });
      } catch (error) {
        if (!execution.signal.aborted) options.onError?.(error);
      } finally {
        if (active === execution) {
          active = undefined;
          update({ running: false });
        }
      }
    },
    cancel() {
      active?.abort();
    },
  };

  return {
    id: "console.commandInput",
    controller,
    activate(host) {
      host.services.provide(consoleCommandInputService, controller);
      const renderInput = options.renderInput;
      if (renderInput) {
        host.extensions.register(consoleExtensionPoints.panelElement, {
          id: "console.commandInput:input",
          placement: options.placement ?? "footer",
          render: (context) => renderInput({ ...context, controller }),
        });
      }
      return () => controller.cancel();
    },
  };
}
