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
  onSubmit: (command: string, context: CommandContext) => void | Promise<void>;
  onError?: (error: unknown) => void;
  historyLimit?: number;
  placement?: ConsolePanelElementPlacement;
  renderInput?: (
    controller: CommandInputController,
    context: ConsolePanelElementContext,
  ) => unknown;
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
  previous(): void;
  next(): void;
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
  let state: CommandInputState = { value: "", history: [], running: false };
  let active: AbortController | undefined;
  let cursor = 0;
  let draft = "";
  const listeners = new Set<() => void>();
  function update(patch: Partial<CommandInputState>) {
    state = { ...state, ...patch };
    for (const listener of listeners) listener();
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
    async submit() {
      const command = state.value;
      if (active || !command.trim()) return;
      const execution = new AbortController();
      active = execution;
      const history = limit ? [...state.history, command].slice(-limit) : [];
      cursor = history.length;
      draft = "";
      update({ value: "", history, running: true });
      try {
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
          render: (context) => renderInput(controller, context),
        });
      }
      return () => controller.cancel();
    },
  };
}
