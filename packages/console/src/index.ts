import "./styles.css";

/**
 * Public entry point for @moyarich/console.
 *
 * Exports React renderers, hooks, structured/ANSI message types, and extension
 * points. Runtime capture, event primitives, and transports belong to console-core.
 */

export {
  consoleCapabilities,
  consoleExtensionPoints,
  consoleServices,
} from "./addons";
export type {
  ConsoleAddon,
  ConsoleAddonManager,
  ConsoleCapability,
  ConsoleExtensionPoint,
  ConsoleOutputEntryDecorator,
  ConsoleOutputEntryDecoratorContext,
  ConsoleFrameDecorator,
  ConsoleFrameDecoratorContext,
  ConsoleEmptyStateRenderer,
  ConsoleEmptyStateRendererContext,
  ConsoleKeyboardShortcut,
  ConsoleKeyboardShortcutContext,
  ConsoleMessageTextProvider,
  ConsoleMessageTextProviderContext,
  ConsoleMessageDecoration,
  ConsoleMessageDecorationContext,
  ConsoleMessageDecorationPlacement,
  ConsoleMessageFilterContext,
  ConsolePanelElement,
  ConsolePanelElementContext,
  ConsolePanelElementPlacement,
  ConsoleServiceToken,
} from "./addons";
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
  ConsoleMessageFilter,
  ConsoleMessageModeProps,
  ConsoleMode,
  ConsoleProps,
} from "./components/Console";
export type {
  ConsoleDataService,
  ConsoleDataSnapshot,
  ConsoleProcessDataSnapshot,
  ConsoleProcessViewEntry,
  ConsoleStructuredDataSnapshot,
} from "./data";
export type { ConsoleScrollOptions, ConsoleViewportService } from "./viewport";
export { ConsoleMessage } from "./components/ConsoleMessage";
export type {
  ConsoleAction,
  ConsoleActionContextBase,
  ConsoleActionPredicate,
  ConsoleActionVariant,
  ConsoleContextMenuAction,
  ConsoleContextMenuActionContext,
  ConsoleMessageAction,
  ConsoleMessageActionContext,
  ConsolePanelAction,
  ConsoleObjectActionContext,
  ConsoleSurfaceActionContext,
} from "./actions";
export {
  ConsoleStdout,
  strictJsonOutputParser,
} from "./components/ConsoleStdout";
export { Terminal } from "./components/Terminal";
export type { TerminalOutputEntry, TerminalProps } from "./components/Terminal";
export type {
  ConsoleOutputStream,
  ConsoleStdoutEntry,
  ConsoleStdoutProps,
  ConsoleStructuredOutputParser,
  ConsoleStructuredOutputParserContext,
} from "./components/ConsoleStdout";
export {
  processConsoleOutputEntry,
  resolveConsoleProcessControls,
  resolveConsoleProcessOutput,
  resolveConsoleProcessOutputEntries,
} from "./processOutput";
export type {
  ConsoleProcessOutput,
  ConsoleProcessControlEvent,
  ConsoleProcessControlOutput,
  ConsoleProcessControlParser,
  ConsoleProcessControlParserContext,
  ConsoleProcessControlParserResult,
  ConsoleProcessOutputMetadata,
  ConsoleProcessOutputProcessor,
  ConsoleProcessOutputProcessorContext,
  ConsoleProcessOutputProcessorResult,
  ConsoleResolvedProcessControls,
  ConsoleResolvedProcessOutput,
  ConsoleResolvedProcessOutputEntry,
} from "./processOutput";
export {
  ConsoleLinkedText,
  isSafeConsoleLinkTarget,
  resolveConsoleLinks,
} from "./links";
export type {
  ConsoleLink,
  ConsoleLinkActionContext,
  ConsoleLinkProvider,
  ConsoleLinkProviderContext,
  ConsoleLinkedTextProps,
} from "./links";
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
export { CONSOLE_METHODS } from "./consoleMethods";
export { normalizeConsoleTableData } from "./utils/console/table/normalizeConsoleTableData";
export { formatConsoleObjectForCopy } from "./utils/console/formatConsoleObjectForCopy";
export { writeClipboardText } from "./utils/browser/clipboard";
export { useConsoleMessages } from "./hooks/useConsoleMessages";
export type { UseConsoleMessagesOptions } from "./hooks/useConsoleMessages";
export type {
  ConsoleMethod,
  ConsoleMessageData,
  RunOutput,
  DirOptions,
  ConsoleEvent,
  ConsoleTransportEnvelope,
} from "./types";

export type { ConsoleValueDisplay } from "./utils/console/valueDisplay";
export { stringifyConsoleValue } from "./utils/console/valueDisplay";

export {
  ConsoleVirtualList,
  getConsoleVirtualRange,
} from "./components/ConsoleVirtualList";
export type { ConsoleVirtualListProps } from "./components/ConsoleVirtualList";

export { useConsoleOutputPause } from "./hooks/useConsoleOutputPause";
