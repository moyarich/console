import {
  consoleExtensionPoints,
  createConsoleServiceToken,
  type ConsoleAddon,
  type ConsoleStdoutEntry,
  type ConsolePanelElementContext,
  type ConsolePanelElementPlacement,
} from "@moyarich/console-core";

export interface CommandContext {
  readonly signal: AbortSignal;
  /** Request a line of interactive input from the user. */
  readLine(prompt?: string): Promise<string>;
  /** Forward process output while this command is active. */
  write(entry: ConsoleStdoutEntry): void;
}

export interface CommandInputControllerOptions {
  /** Application-owned execution callback. The addon never evaluates commands. */
  onSubmit: (command: string, context: CommandContext) => void | Promise<void>;
  onError?: (error: unknown) => void;
  onOutput?: (entry: ConsoleStdoutEntry) => void;
  echo?: boolean | ((command: string) => ConsoleStdoutEntry);
  /** Maximum number of stored commands. Set to zero to disable history. */
  historyLimit?: number;
  initialHistory?: readonly string[];
  onHistoryChange?: (history: readonly string[]) => void;
  initialValue?: string;
  onValueChange?: (value: string) => void;
  /** Synchronous suggestions for the current input; return complete commands. */
  complete?: (value: string) => readonly string[];
}

export interface CommandInputOptions extends CommandInputControllerOptions {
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
  readonly inputPrompt?: string;
  readonly waitingForInput: boolean;
  readonly cancelling: boolean;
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

export function createCommandInputController(
  options: CommandInputControllerOptions,
): CommandInputController {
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
    waitingForInput: false,
    cancelling: false,
  };
  let active: AbortController | undefined;
  let pendingInput: { resolve(value: string): void; reject(error: unknown): void } | undefined;
  const rejectPendingInput = (error: unknown) => {
    const request = pendingInput;
    pendingInput = undefined;
    request?.reject(error);
  };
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
      if (state.running) return;
      if (cursor === state.history.length) draft = state.value;
      if (cursor > 0) {
        cursor--;
        update({ value: state.history[cursor] ?? "" });
      }
    },
    next() {
      if (state.running) return;
      if (cursor < state.history.length) {
        cursor++;
        update({ value: state.history[cursor] ?? draft });
      }
    },
    getCompletions() {
      if (state.running) return [];
      return [...new Set(options.complete?.(state.value) ?? [])].filter(
        (candidate) => candidate.length > 0 && candidate !== state.value,
      );
    },
    async submit() {
      const command = state.value;
      if (pendingInput) {
        const request = pendingInput;
        pendingInput = undefined;
        update({ value: "", waitingForInput: false, inputPrompt: undefined });
        request.resolve(command);
        return;
      }
      if (active || !command.trim()) return;
      const execution = new AbortController();
      active = execution;
      const history = restrictHistory([...state.history, command]);
      cursor = history.length;
      draft = "";
      try {
        update({ value: "", history, running: true });
        if (options.echo) {
          options.onOutput?.(
            typeof options.echo === "function"
              ? options.echo(command)
              : { data: command + "\n", stream: "stdout" },
          );
        }
        await options.onSubmit(command, {
          signal: execution.signal,
          write(entry) {
            if (active === execution && !execution.signal.aborted) {
              options.onOutput?.(entry);
            }
          },
          readLine(prompt = "") {
            if (execution.signal.aborted || active !== execution) {
              return Promise.reject(new Error("Command is no longer active."));
            }
            if (pendingInput) {
              return Promise.reject(new Error("An input request is already pending."));
            }
            return new Promise<string>((resolve, reject) => {
              pendingInput = { resolve, reject };
              update({ value: "", waitingForInput: true, inputPrompt: prompt });
            });
          },
        });
      } catch (error) {
        if (!execution.signal.aborted) options.onError?.(error);
      } finally {
        if (active === execution) {
          active = undefined;
          rejectPendingInput(new Error("Command ended before input was supplied."));
          update({
            running: false,
            waitingForInput: false,
            inputPrompt: undefined,
            cancelling: false,
          });
        }
      }
    },
    cancel() {
      if (!active || active.signal.aborted) return;
      active.abort();
      update({ cancelling: true });
      if (pendingInput) {
        const request = pendingInput;
        pendingInput = undefined;
        request.reject(new Error("Command cancelled."));
        update({ waitingForInput: false, inputPrompt: undefined });
      }
    },
  };

  return controller;
}

export function createCommandInputAddon(
  options: CommandInputOptions,
): ConsoleAddon & { controller: CommandInputController } {
  const controller = createCommandInputController(options);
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
