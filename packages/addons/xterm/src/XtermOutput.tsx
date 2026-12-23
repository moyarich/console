import { resolveAddonMessages, type AddonTranslations } from "./localization";
import { useEffect, useRef, type CSSProperties } from "react";
import { Terminal, type ITerminalOptions, type ITerminalInitOnlyOptions } from "@xterm/xterm";
import type { ConsoleStdoutEntry } from "@moyarich/console-core";
import { observeTerminalSize, synchronizeTerminalOutput } from "./terminalOutput";
import "@xterm/xterm/css/xterm.css";
import "./XtermOutput.css";

export { isAppendOnly } from "./terminalOutput";

export interface XtermOutputOptions {
  locale?: string;
  translations?: AddonTranslations;
  className?: string;
  style?: CSSProperties;
  terminalOptions?: ITerminalOptions & ITerminalInitOnlyOptions;
  autoResize?: boolean;
  createTerminal?: (options: ITerminalOptions & ITerminalInitOnlyOptions) => Terminal;
  onTerminalReady?: (terminal: Terminal) => void;
}

/** The addon owns terminal creation, updates, and disposal. */
export function XtermOutput({
  entries,
  locale = "en",
  translations,
  className = "",
  style,
  terminalOptions,
  autoResize = true,
  createTerminal,
  onTerminalReady,
}: XtermOutputOptions & {
  entries: readonly (ConsoleStdoutEntry | string)[];
}) {
  const labels = resolveAddonMessages(locale, translations);
  const element = useRef<HTMLDivElement>(null);
  const terminal = useRef<Terminal | null>(null);
  const written = useRef<readonly (ConsoleStdoutEntry | string)[]>([]);
  const initialOptions = useRef({ terminalOptions, autoResize, createTerminal, onTerminalReady });

  useEffect(() => {
    if (!element.current) return;
    const initial = initialOptions.current;
    const options = {
      convertEol: true,
      disableStdin: true,
      screenReaderMode: true,
      scrollback: 5000,
      ...initial.terminalOptions,
    };
    const instance = initial.createTerminal
      ? initial.createTerminal(options)
      : new Terminal(options);
    instance.open(element.current);
    const stopResize = initial.autoResize
      ? observeTerminalSize(instance, element.current)
      : undefined;
    terminal.current = instance;
    written.current = [];
    initial.onTerminalReady?.(instance);
    return () => {
      stopResize?.();
      terminal.current = null;
      written.current = [];
      instance.dispose();
    };
  }, []);

  useEffect(() => {
    const instance = terminal.current;
    if (!instance) return;
    written.current = synchronizeTerminalOutput(instance, written.current, entries);
  }, [entries]);

  return (
    <div
      ref={element}
      className={`console-xterm-output ${className}`.trim()}
      aria-label={labels.terminal}
      style={style}
    />
  );
}
