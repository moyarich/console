import "./styles.css";

/**
 * Public entry point for @moyarich/console.
 *
 * Exports React renderers, hooks, and host-specific types and utilities.
 * Shared contracts and runtime APIs belong to console-core.
 */

export { Console } from "./components/Console";
export {
  createConsoleFormatters,
  resolveConsoleDirection,
  useConsoleLocale,
  ConsoleLocaleContext,
} from "./locale";
export type { ConsoleDirection, ConsoleLocaleOptions } from "./locale";
export {
  consoleLocales,
  englishConsoleMessages,
  resolveConsoleMessages,
} from "./localization";
export type { ConsoleMessages, ConsoleTranslations } from "./localization";
export type {
  ConsoleTerminalModeProps,
  ConsoleHandle,
  ConsoleFrameIcons,
  ConsoleHeader,
  ConsoleHeaderContext,
  ConsoleMessageModeProps,
  ConsoleProps,
} from "./components/Console";
export { ConsoleMessage } from "./components/ConsoleMessage";
export type {
  ConsoleAction,
  ConsoleContextMenuAction,
  ConsoleMessageAction,
  ConsolePanelAction,
} from "./actions";
export {
  ConsoleStdout,
  strictJsonOutputParser,
} from "./components/ConsoleStdout";
export { Terminal } from "./components/Terminal";
export type { TerminalOutputEntry, TerminalProps } from "./components/Terminal";
export type { ConsoleStdoutProps } from "./components/ConsoleStdout";
export {
  processConsoleOutputEntry,
  resolveConsoleProcessControls,
  resolveConsoleProcessOutput,
  resolveConsoleProcessOutputEntries,
} from "./processOutput";
export type {
  ConsoleResolvedProcessControls,
  ConsoleResolvedProcessOutput,
} from "./processOutput";
export {
  ConsoleLinkedText,
  isSafeConsoleLinkTarget,
  resolveConsoleLinks,
} from "./links";
export type { ConsoleLinkedTextProps } from "./links";
export { ConsoleValue } from "./components/ConsoleValue";
export { ConsoleTable } from "./components/ConsoleTable";
export { getConsoleValueType } from "./renderers";
export type {
  ConsoleMessageRenderer,
  ConsoleMessageRendererContext,
  ConsoleOutputRenderer,
  ConsoleOutputRendererContext,
  ConsoleValueRenderer,
  ConsoleValueRendererContext,
} from "./renderers";
export { normalizeConsoleTableData } from "./utils/console/table/normalizeConsoleTableData";
export { useConsoleMessages } from "./hooks/useConsoleMessages";
export type { UseConsoleMessagesOptions } from "./hooks/useConsoleMessages";

export type { ConsoleValueDisplay } from "./utils/console/valueDisplay";
export { stringifyConsoleValue } from "./utils/console/valueDisplay";

export {
  ConsoleVirtualList,
  getConsoleVirtualRange,
} from "./components/ConsoleVirtualList";
export type { ConsoleVirtualListProps } from "./components/ConsoleVirtualList";

export { useConsoleOutputPause } from "./hooks/useConsoleOutputPause";
