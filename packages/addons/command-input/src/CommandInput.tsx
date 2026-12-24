import {
  useId,
  useState,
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
  cancellingLabel?: string;
  inputLabel?: string;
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
  cancellingLabel = "Cancelling…",
  inputLabel = "Send",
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
  const listId = useId();
  const [focused, setFocused] = useState(false);
  const [dismissedValue, setDismissedValue] = useState<string>();
  const [activeIndex, setActiveIndex] = useState(-1);
  const open =
    !multiline &&
    focused &&
    dismissedValue !== state.value &&
    completions.length > 0;
  const selectedIndex = activeIndex < completions.length ? activeIndex : -1;

  function accept(candidate: string) {
    controller.setValue(candidate);
    setDismissedValue(candidate);
    setActiveIndex(-1);
  }

  const onChange = (event: ChangeEvent<CommandField>) => {
    setDismissedValue(undefined);
    setActiveIndex(-1);
    controller.setValue(event.target.value);
  };
  const onKeyDown = (event: KeyboardEvent<CommandField>) => {
    if (event.nativeEvent.isComposing) return;
    if (
      state.running &&
      event.ctrlKey &&
      !event.metaKey &&
      event.key.toLowerCase() === "c" &&
      event.currentTarget.selectionStart === event.currentTarget.selectionEnd
    ) {
      event.preventDefault();
      controller.cancel();
      return;
    }
    if (open && event.key === "Escape") {
      event.preventDefault();
      setDismissedValue(state.value);
      setActiveIndex(-1);
    } else if (
      open &&
      !event.altKey &&
      (event.key === "ArrowDown" || event.key === "ArrowUp")
    ) {
      event.preventDefault();
      setActiveIndex((index) =>
        event.key === "ArrowDown"
          ? (index + 1) % completions.length
          : index <= 0
            ? completions.length - 1
            : index - 1,
      );
    } else if (open && event.key === "Enter" && selectedIndex >= 0) {
      const candidate = completions[selectedIndex];
      if (candidate !== undefined) {
        event.preventDefault();
        accept(candidate);
      }
    } else if (
      event.key === "Tab" &&
      !event.shiftKey &&
      completions.length === 1
    ) {
      const candidate = completions[0];
      if (candidate !== undefined) {
        event.preventDefault();
        accept(candidate);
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
      setActiveIndex(-1);
      setDismissedValue(undefined);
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
        setActiveIndex(-1);
        setDismissedValue("");
        void controller.submit();
      }}
    >
      <span className="console-command-input__prompt" aria-hidden="true">
        {state.waitingForInput ? state.inputPrompt || prompt : prompt}
      </span>
      {multiline ? (
        <textarea
          className="console-command-input__field"
          rows={2}
          aria-label={state.waitingForInput ? state.inputPrompt || inputLabel : placeholder}
          readOnly={state.running && !state.waitingForInput}
          placeholder={placeholder}
          value={state.value}
          onChange={onChange}
          onKeyDown={onKeyDown}
        />
      ) : (
        <div className="console-command-input__field-wrap">
          <input
            className="console-command-input__field"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={open}
            aria-controls={open ? listId : undefined}
            aria-activedescendant={
              open && selectedIndex >= 0
                ? `${listId}-${selectedIndex}`
                : undefined
            }
            onFocus={() => {
              setFocused(true);
              setDismissedValue(undefined);
            }}
            onBlur={() => {
              setFocused(false);
              setActiveIndex(-1);
            }}
            aria-label={state.waitingForInput ? state.inputPrompt || inputLabel : placeholder}
          readOnly={state.running && !state.waitingForInput}
            placeholder={placeholder}
            value={state.value}
            onChange={onChange}
            onKeyDown={onKeyDown}
          />
          {open && (
            <ul
              id={listId}
              role="listbox"
              aria-label={completionLabel}
              className="console-command-input__suggestions"
            >
              {completions.map((candidate, index) => (
                <li
                  key={candidate}
                  id={`${listId}-${index}`}
                  role="option"
                  aria-selected={index === selectedIndex}
                  className={
                    index === selectedIndex
                      ? "console-command-input__suggestion console-command-input__suggestion--active"
                      : "console-command-input__suggestion"
                  }
                  onPointerDown={(event) => event.preventDefault()}
                  onClick={() => accept(candidate)}
                >
                  {candidate}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      {multiline && completions.length > 1 && (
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
      {state.running && (
        <button type="button" disabled={state.cancelling} onClick={controller.cancel}>
          {state.cancelling ? cancellingLabel : cancelLabel}
        </button>
      )}
      {(!state.running || state.waitingForInput) && (
        <button type="submit" disabled={!state.waitingForInput && !state.value.trim()}>
          {state.waitingForInput ? inputLabel : submitLabel}
        </button>
      )}
    </form>
  );
}
