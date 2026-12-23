import {
  useSyncExternalStore,
  type ChangeEvent,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import type { CommandInputController } from "./headless";

type CommandField = HTMLInputElement | HTMLTextAreaElement;

export interface CommandInputProps {
  controller: CommandInputController;
  prompt?: string;
  placeholder?: string;
  submitLabel?: string;
  cancelLabel?: string;
  completionLabel?: string;
  /** Ctrl/Cmd+Enter submits; Enter inserts a newline. */
  multiline?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function CommandInput({
  controller,
  prompt = "$",
  placeholder = "Enter a command",
  submitLabel = "Run",
  cancelLabel = "Cancel",
  completionLabel = "Completions",
  multiline = false,
  className,
  style,
}: CommandInputProps) {
  const state = useSyncExternalStore(
    controller.subscribe,
    controller.getState,
    controller.getState,
  );
  const completions = controller.getCompletions();

  const onChange = (event: ChangeEvent<CommandField>) => {
    controller.setValue(event.target.value);
  };
  const onKeyDown = (event: KeyboardEvent<CommandField>) => {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "Tab" && completions.length === 1) {
      const candidate = completions[0];
      if (candidate !== undefined) {
        event.preventDefault();
        controller.setValue(candidate);
      }
    } else if (
      multiline &&
      event.key === "Enter" &&
      (event.ctrlKey || event.metaKey)
    ) {
      event.preventDefault();
      void controller.submit();
    } else if (
      (!multiline || event.altKey) &&
      (event.key === "ArrowUp" || event.key === "ArrowDown")
    ) {
      event.preventDefault();
      if (event.key === "ArrowUp") controller.previous();
      else controller.next();
    }
  };

  return (
    <form
      className={["console-command-input", className].filter(Boolean).join(" ")}
      style={style}
      onSubmit={(event) => {
        event.preventDefault();
        void controller.submit();
      }}
    >
      <span className="console-command-input__prompt" aria-hidden="true">
        {prompt}
      </span>
      {multiline ? (
        <textarea
          className="console-command-input__field"
          rows={2}
          aria-label={placeholder}
          placeholder={placeholder}
          value={state.value}
          onChange={onChange}
          onKeyDown={onKeyDown}
        />
      ) : (
        <input
          className="console-command-input__field"
          aria-label={placeholder}
          placeholder={placeholder}
          value={state.value}
          onChange={onChange}
          onKeyDown={onKeyDown}
        />
      )}
      {completions.length > 1 && (
        <select
          className="console-command-input__completions"
          aria-label={completionLabel}
          value=""
          onChange={(event) => controller.setValue(event.target.value)}
        >
          <option value="" disabled>
            {completionLabel}
          </option>
          {completions.map((candidate) => (
            <option key={candidate} value={candidate}>
              {candidate}
            </option>
          ))}
        </select>
      )}
      {state.running ? (
        <button type="button" onClick={controller.cancel}>
          {cancelLabel}
        </button>
      ) : (
        <button type="submit" disabled={!state.value.trim()}>
          {submitLabel}
        </button>
      )}
    </form>
  );
}
