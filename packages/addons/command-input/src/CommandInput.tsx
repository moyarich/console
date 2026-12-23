import { useSyncExternalStore, type CSSProperties } from "react";
import type { CommandInputController } from "./headless";

export interface CommandInputProps {
  controller: CommandInputController;
  prompt?: string;
  placeholder?: string;
  submitLabel?: string;
  cancelLabel?: string;
  className?: string;
  style?: CSSProperties;
}

export function CommandInput({
  controller,
  prompt = "$",
  placeholder = "Enter a command",
  submitLabel = "Run",
  cancelLabel = "Cancel",
  className,
  style,
}: CommandInputProps) {
  const state = useSyncExternalStore(
    controller.subscribe,
    controller.getState,
    controller.getState,
  );
  return (
    <form
      className={["console-command-input", className].filter(Boolean).join(" ")}
      style={style}
      onSubmit={(event) => {
        event.preventDefault();
        void controller.submit();
      }}
    >
      <span aria-hidden="true">{prompt}</span>
      <input
        aria-label={placeholder}
        placeholder={placeholder}
        value={state.value}
        onChange={(event) => controller.setValue(event.target.value)}
        onKeyDown={(event) => {
          if (event.nativeEvent.isComposing) return;
          if (event.key === "ArrowUp" || event.key === "ArrowDown") {
            event.preventDefault();
            if (event.key === "ArrowUp") controller.previous();
            else controller.next();
          }
        }}
      />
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
