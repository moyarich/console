import { ConsoleTextHighlightContext } from "../textHighlights";
import {
  resolveConsoleMessages,
  type ConsoleTranslations,
} from "../localization";
import {
  ConsoleLocaleContext,
  resolveConsoleDirection,
  type ConsoleDirection,
} from "../locale";
import { Copy, MoreHorizontal, SquareTerminal, Trash2 } from "lucide-react";
import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type Ref,
  type RefObject,
} from "react";
import { ConsoleContextMenu } from "./ConsoleContextMenu";
import { ConsoleMessage } from "./ConsoleMessage";
import { decorateConsoleOutputEntry } from "../outputEntryDecorator";
import {
  ConsoleResolvedStdout,
  type ConsoleProcessControlParser,
  type ConsoleProcessOutputProcessor,
  type ConsoleStdoutEntry,
  type ConsoleStructuredOutputParser,
} from "./ConsoleStdout";
import { resolveConsoleProcessOutput } from "../processOutput";
import {
  consoleExtensionPoints,
  createConsoleDataController,
  writeClipboardText,
  type ConsoleAddon,
  type ConsoleDataController,
  type ConsoleDataSnapshot,
  type ConsoleEmptyStateRenderer,
  type ConsoleEmptyStateRendererContext,
  type ConsoleExtensionRegistry,
  type ConsoleFrameDecorator,
  type ConsoleKeyboardShortcut,
  type ConsoleKeyboardShortcutContext,
  type ConsoleMessageData,
  type ConsoleMessageDecoration,
  type ConsoleMessageDecorationPlacement,
  type ConsoleMessageFilter as CoreConsoleMessageFilter,
  type ConsoleMessageFilterContext,
  type ConsoleMode as ConsoleModeType,
  type ConsoleOutputEntryDecorator,
  type ConsolePanelElement,
  type ConsolePanelElementContext,
  type ConsolePanelElementPlacement,
  type ConsoleScrollOptions,
  type RunOutput,
} from "@moyarich/console-core";
import {
  dispatchOutputRenderer,
  type ConsoleMessageRenderer,
  type ConsoleOutputRenderer,
  type ConsoleValueRenderer,
} from "../renderers";
import {
  resolveConsoleActions,
  type ConsoleContextMenuAction,
  type ConsoleMessageAction,
  type ConsolePanelAction,
  type ConsoleSurfaceActionContext,
} from "../actions";
import { ConsoleVirtualList } from "./ConsoleVirtualList";
import type { ConsoleLinkProvider } from "../links";
import type { ConsoleValueDisplay } from "../utils/console/valueDisplay";

import { useConsoleAddons } from "../hooks/useConsoleAddons";

import {
  createConsoleViewportController,
  type ConsoleViewportController,
} from "../viewport";

/** Rendering mode selected by the top-level console component. */
export type ConsoleMode = ConsoleModeType;

/** Supported imperative surface exposed through the top-level Console ref. */
export interface ConsoleHandle {
  scrollToTop(): void;
  scrollToBottom(): void;
  scrollToMessage(id: string, options?: ConsoleScrollOptions): boolean;
  isAtBottom(): boolean;
  isAtTop(): boolean;
  focus(): void;
}

/**
 * Predicate used to decide whether a structured message should be visible.
 */
export type ConsoleMessageFilter = CoreConsoleMessageFilter;

/** Header content supplied to a host-defined header renderer. Render each slot at most once. */
export interface ConsoleHeaderContext extends ConsolePanelElementContext {
  readonly title: string;
  readonly subtitle?: string;
  readonly heading: ReactNode;
  readonly start: ReactNode;
  readonly end: ReactNode;
  readonly actions: ReactNode;
  readonly clear: (() => void) | undefined;
  readonly copyOutput: (() => void) | undefined;
}

/** Header content or a renderer that composes the built-in header slots. */
export type ConsoleHeader =
  ReactNode | ((context: ConsoleHeaderContext) => ReactNode);

/** Optional replacements for the built-in frame icons. Null hides an icon. */
export interface ConsoleFrameIcons {
  heading?: ReactNode;
  actions?: ReactNode;
  copy?: ReactNode;
  clear?: ReactNode;
  empty?: ReactNode;
}

/** Props shared by structured and terminal console modes. */
interface ConsoleSharedProps {
  /** BCP 47 locale for built-in console UI strings. @default en */
  locale?: string;
  /** Writing direction for localized UI; auto resolves from locale. @default auto */
  dir?: ConsoleDirection | "auto";
  /** Override any built-in localized UI labels. */
  translations?: ConsoleTranslations;
  /** Virtualize structured rows to reduce mounted DOM work for large logs. @default false */
  virtualize?: boolean;
  /**
   * Wrap long output lines or preserve them with horizontal scrolling.
   * Applies to the built-in output; custom renderers may manage their own layout.
   * @default wrap
   */
  outputOverflow?: "wrap" | "scroll";
  /** Imperative navigation ref for the mounted console viewport. */
  ref?: Ref<ConsoleHandle | null>;
  /** Called after mounting with the imperative Console handle. May return unmount cleanup. */
  onMount?: (handle: ConsoleHandle) => void | (() => void);
  /** Fires after a committed mode transition and its data snapshot publication; not on initial mount. */
  onModeChange?: (next: ConsoleMode, previous: ConsoleMode) => void;
  /** Fires after successful synchronous reconciliation of enabled addons. */
  onAddonsReady?: (context: {
    mode: ConsoleMode;
    addonIds: readonly string[];
  }) => void;
  /** Reports caught synchronous addon activation or disposal errors. */
  onAddonError?: (
    error: unknown,
    addonId: string,
    phase: "activate" | "dispose",
  ) => void;
  /** Fires after a successful synchronous addon generation and the first mode snapshot publication. Does not await async persistence. */
  onReady?: (context: {
    handle: ConsoleHandle;
    mode: ConsoleMode;
    snapshot: ConsoleDataSnapshot;
  }) => void;
  /** Reports caught synchronous Console lifecycle errors; not render failures or async rejections. */
  onError?: (
    error: unknown,
    context: {
      phase:
        "mount" | "ready" | "addon-activate" | "addon-dispose" | "callback";
      addonId?: string;
    },
  ) => void;
  /** Called by the built-in clear action. Omit to disable clear behavior. */
  onClear?: () => void;
  /** Screen-reader announcement policy. Off avoids announcing each streamed entry. @default off */
  announcementMode?: "off" | "polite" | "assertive";
  /** Accessible name for the output log; defaults to the console title. */
  outputLabel?: string;
  /** Keep the output pinned to the bottom while the user remains near it. @default true */
  autoScroll?: boolean;
  /** Header slot. Omit for the default header; pass null to hide it. */
  header?: ConsoleHeader;
  /** Replace individual built-in frame icons without changing their controls. */
  icons?: ConsoleFrameIcons;
  /** Whether to include the built-in clear command when `onClear` is provided. @default true */
  showClearButton?: boolean;
  /** Additional React content rendered in the header actions popover. */
  actions?: ReactNode;
  /** Typed actions rendered in the header actions popover. */
  panelActions?: readonly ConsolePanelAction[];
  /** Host-defined actions available from the right-click context menu. */
  contextMenuActions?: readonly ConsoleContextMenuAction[];
  /** Header title. @default Console */
  title?: string;
  /** Optional header subtitle. Omitted by default. */
  subtitle?: string;
  /** Message shown when the selected mode has no visible output. */
  emptyMessage?: string;
  /** Additional class names applied to the root console element. */
  className?: string;
  /** Inline styles applied to the root console element, including public theme variables. */
  style?: CSSProperties;
  /** Custom renderers that can replace the complete inner output surface. */
  outputRenderers?: readonly ConsoleOutputRenderer[];
  /** Custom renderers for values displayed by either console mode. */
  valueRenderers?: readonly ConsoleValueRenderer[];
  /** Built-in value display strategy for structured messages. @default structured */
  valueDisplay?: ConsoleValueDisplay;
  /** @deprecated Automatic detection is provided by @moyarich/console-addon-links. */
  detectLinks?: boolean;
  /** Ordered application-specific link providers used in either mode. */
  linkProviders?: readonly ConsoleLinkProvider[];
  /** Addons activated for this mounted console. */
  addons?: readonly ConsoleAddon[];
  /** IDs of supplied addons to keep unloaded. */
  disabledAddonIds?: readonly string[];
}

/** Props for browser-style structured console rendering. */
export interface ConsoleMessageModeProps extends ConsoleSharedProps {
  /** Selects structured console mode. This is the default mode. */
  mode?: "console";
  /** Run result used as an alternative source of messages and runtime error text. */
  output?: RunOutput;
  /** Structured messages to render. Takes precedence over `output.messages`. */
  messages?: ConsoleMessageData[];
  /** Optional runtime error appended as a synthetic error message. */
  error?: string;
  /** Observes initial and replaced unfiltered source messages, before synthetic errors. */
  onMessagesChange?: (messages: readonly ConsoleMessageData[]) => void;
  /** Controls which structured messages are visible. */
  filter?: ConsoleMessageFilter;
  /** Ordered custom renderers for complete structured messages. */
  messageRenderers?: readonly ConsoleMessageRenderer[];
  /** Host-defined actions shown for a selected structured message. */
  messageActions?: readonly ConsoleMessageAction[];
}

/** Props for terminal-style terminal rendering. */
export interface ConsoleTerminalModeProps extends ConsoleSharedProps {
  /** Selects terminal mode. */
  mode: "terminal";
  /** ANSI-aware stdout/stderr entries or raw strings to render. */
  messages?: readonly (ConsoleStdoutEntry | string)[];
  /** Observes the initial and subsequently replaced raw terminal input (before parsing). */
  onOutputChange?: (entries: readonly (ConsoleStdoutEntry | string)[]) => void;
  /** Parse complete JSON object/array lines into structured value inspectors. */
  parseStructuredOutput?: boolean;
  /** Ordered raw control parsers applied before line normalization. */
  processControlParsers?: readonly ConsoleProcessControlParser[];
  /** Ordered process-output processors applied before structured parsing/rendering. */
  processors?: readonly ConsoleProcessOutputProcessor[];
  /** Ordered custom parsers that can promote text lines into structured values. */
  structuredOutputParsers?: readonly ConsoleStructuredOutputParser[];
  output?: never;
  error?: never;
  onMessagesChange?: never;
  filter?: never;
  messageRenderers?: never;
}

/** Discriminated prop union for the top-level {@link Console} component. */
export type ConsoleProps = ConsoleMessageModeProps | ConsoleTerminalModeProps;

interface ConsoleFrameProps extends ConsoleSharedProps {
  mode: ConsoleMode;
  surfaceRef: RefObject<HTMLDivElement | null>;
  viewport: ConsoleViewportController;
  hasMessages: boolean;
  isEmpty: boolean;
  scrollKey: unknown;
  getCopyText?: () => string;
  children: ReactNode;
  messageActions?: readonly ConsoleMessageAction[];
  frameDecorators?: readonly ConsoleFrameDecorator<ReactNode>[];
  panelElements?: readonly ConsolePanelElement<ReactNode>[];
  emptyStateRenderers?: readonly ConsoleEmptyStateRenderer<ReactNode>[];
  keyboardShortcuts?: readonly ConsoleKeyboardShortcut[];
}

const EMPTY_MESSAGES: ConsoleMessageData[] = [];
const EMPTY_TERMINAL_OUTPUT: readonly (ConsoleStdoutEntry | string)[] = [];
interface ConsoleResolvedAddonProps {
  addonExtensions: ConsoleExtensionRegistry;
  data: ConsoleDataController;
  surfaceRef: RefObject<HTMLDivElement | null>;
  viewport: ConsoleViewportController;
}

function mergeContributions<T>(
  direct: readonly T[] | undefined,
  addon: readonly T[],
): readonly T[] | undefined {
  if (!direct?.length) return addon.length ? addon : undefined;
  if (!addon.length) return direct;
  return [...direct, ...addon];
}

function renderConsoleFrameDecorators(
  decorators: readonly ConsoleFrameDecorator<ReactNode>[] | undefined,
  mode: ConsoleMode,
  renderDefault: () => ReactNode,
): ReactNode {
  let render = renderDefault;

  for (const decorator of [...(decorators ?? [])].reverse()) {
    const renderNext = render;
    render = () =>
      decorator.render({
        mode,
        renderDefault: renderNext,
      }) ?? renderNext();
  }

  return render();
}

function renderConsolePanelElements(
  elements: readonly ConsolePanelElement<ReactNode>[] | undefined,
  placement: ConsolePanelElementPlacement,
  context: ConsolePanelElementContext,
): ReactNode {
  const rendered: ReactNode[] = [];

  for (const element of elements ?? []) {
    if (element.placement !== placement) continue;

    try {
      const value = element.render(context);

      if (value !== undefined) {
        rendered.push(
          <div
            key={element.id}
            className="console-panel-element"
            data-console-panel-element={element.id}
          >
            {value}
          </div>,
        );
      }
    } catch {
      // One addon-owned panel element must not break the console frame.
    }
  }

  if (rendered.length === 0) return null;

  return (
    <div
      className={`console-panel-elements console-panel-elements-${placement}`}
      data-console-panel-placement={placement}
    >
      {rendered}
    </div>
  );
}

function renderConsoleMessageDecorations(
  decorations: readonly ConsoleMessageDecoration<ReactNode>[],
  placement: ConsoleMessageDecorationPlacement,
  message: ConsoleMessageData,
  index: number,
  messages: readonly ConsoleMessageData[],
): ReactNode {
  const rendered: ReactNode[] = [];
  const context = { message, index, messages, placement };

  for (const decoration of decorations) {
    if (decoration.placement !== placement) continue;

    try {
      if (decoration.match && !decoration.match(context)) continue;
      const value = decoration.render(context);

      if (value !== undefined) {
        rendered.push(
          <div
            key={decoration.id}
            className="console-message-decoration"
            data-console-message-decoration={decoration.id}
          >
            {value}
          </div>,
        );
      }
    } catch {
      // One addon-owned decoration must not break message rendering.
    }
  }

  if (rendered.length === 0) return null;

  return (
    <div
      className={`console-message-decorations console-message-decorations-${placement}`}
      data-console-message-decoration-placement={placement}
    >
      {rendered}
    </div>
  );
}

function renderConsoleEmptyState(
  renderers: readonly ConsoleEmptyStateRenderer<ReactNode>[] | undefined,
  context: ConsoleEmptyStateRendererContext<ReactNode>,
): ReactNode {
  for (const renderer of renderers ?? []) {
    try {
      if (renderer.mode && renderer.mode !== context.mode) continue;
      if (renderer.match && !renderer.match(context)) continue;

      const rendered = renderer.render(context);
      if (rendered !== undefined) return rendered;
    } catch {
      // One addon-owned empty-state renderer must not break the console.
    }
  }

  return context.renderDefault();
}

function isEditableKeyboardTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;

  return (
    target.isContentEditable ||
    target.matches("input, textarea, select, [contenteditable='true']")
  );
}

function matchesConsoleKeyboardShortcut(
  shortcut: ConsoleKeyboardShortcut,
  event: React.KeyboardEvent<HTMLElement>,
): boolean {
  return (
    event.key.toLocaleLowerCase() === shortcut.key.toLocaleLowerCase() &&
    event.altKey === Boolean(shortcut.altKey) &&
    event.ctrlKey === Boolean(shortcut.ctrlKey) &&
    event.metaKey === Boolean(shortcut.metaKey) &&
    event.shiftKey === Boolean(shortcut.shiftKey)
  );
}

/**
 * Shared frame that renders panel chrome, actions, context-menu support, and
 * the scrollable output surface for both console modes.
 */
function ConsoleFrame({
  mode,
  surfaceRef,
  viewport,
  onClear,
  autoScroll = true,
  announcementMode = "off",
  outputLabel,
  header,
  icons,
  showClearButton = true,
  actions,
  panelActions,
  contextMenuActions,
  title,
  locale = "en",
  dir = "auto",
  translations,
  subtitle,
  emptyMessage,
  className = "",
  style,
  outputOverflow = "wrap",
  hasMessages,
  isEmpty,
  scrollKey,
  getCopyText,
  children,
  messageActions,
  frameDecorators,
  panelElements,
  emptyStateRenderers,
  keyboardShortcuts,
}: ConsoleFrameProps) {
  const strings = useMemo(
    () => resolveConsoleMessages(locale, translations),
    [locale, translations],
  );
  const resolvedTitle = title ?? strings.title;
  const resolvedDirection = resolveConsoleDirection(locale, dir);
  const actionsPopoverId = useId();
  const clear = useCallback(() => {
    onClear?.();
  }, [onClear]);

  const copyOutput = useCallback(() => {
    const value = getCopyText?.() ?? surfaceRef.current?.innerText.trim() ?? "";

    if (value) {
      void writeClipboardText(value);
    }
  }, [getCopyText, surfaceRef]);

  useEffect(() => {
    if (!autoScroll) return;

    viewport.scrollToBottomIfPinned();
  }, [autoScroll, scrollKey, viewport]);

  const panelActionContext = useMemo<ConsoleSurfaceActionContext>(
    () => ({
      kind: "console",
      mode,
      hasMessages,
    }),
    [hasMessages, mode],
  );
  const resolvedPanelActions = useMemo(
    () => resolveConsoleActions(panelActions, panelActionContext),
    [panelActionContext, panelActions],
  );
  const panelElementContext = useMemo<ConsolePanelElementContext>(
    () => ({ mode, hasMessages, isEmpty }),
    [hasMessages, isEmpty, mode],
  );
  const keyboardShortcutContext = useMemo<ConsoleKeyboardShortcutContext>(
    () => ({ mode, hasMessages, isEmpty }),
    [hasMessages, isEmpty, mode],
  );
  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLElement>) => {
      for (const shortcut of keyboardShortcuts ?? []) {
        if (
          !shortcut.allowInEditable &&
          isEditableKeyboardTarget(event.target)
        ) {
          continue;
        }
        if (!matchesConsoleKeyboardShortcut(shortcut, event)) continue;
        if (shortcut.when && !shortcut.when(keyboardShortcutContext)) continue;

        if (shortcut.preventDefault !== false) event.preventDefault();
        if (shortcut.stopPropagation) event.stopPropagation();
        void shortcut.onTrigger(keyboardShortcutContext);
        break;
      }
    },
    [keyboardShortcutContext, keyboardShortcuts],
  );
  const showCopyButton = mode === "terminal";
  const showActions =
    actions ||
    resolvedPanelActions.length > 0 ||
    showCopyButton ||
    (showClearButton && onClear);

  const renderHeader = () => {
    const wrap = (content: ReactNode) =>
      content == null || typeof content === "boolean" ? null : (
        <div className="console-panel-header">
          <div className="console-panel-header-main">{content}</div>
        </div>
      );
    // A supplied element replaces the default slots without evaluating them.
    if (header !== undefined && typeof header !== "function")
      return wrap(header);

    const start = renderConsolePanelElements(
      panelElements,
      "header-start",
      panelElementContext,
    );
    const end = renderConsolePanelElements(
      panelElements,
      "header-end",
      panelElementContext,
    );
    const heading = (
      <div className="console-heading">
        {icons?.heading === undefined ? (
          <SquareTerminal
            className="console-heading-icon"
            size={19}
            aria-hidden="true"
          />
        ) : (
          icons.heading
        )}
        <div className="console-heading-copy">
          <h2>{resolvedTitle}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
      </div>
    );
    const actionMenu = showActions ? (
      <div className="console-actions-popover-shell">
        <button
          type="button"
          className="console-actions-trigger"
          aria-label={strings.actions}
          aria-haspopup="menu"
          popoverTarget={actionsPopoverId}
          title={strings.actions}
        >
          {icons?.actions === undefined ? (
            <MoreHorizontal size={18} aria-hidden="true" />
          ) : (
            icons.actions
          )}
        </button>

        <div
          id={actionsPopoverId}
          className="console-actions-popover"
          popover="auto"
          aria-label={strings.actions}
          onClickCapture={(event) => {
            const target = event.target;

            if (
              target instanceof Element &&
              target.closest("button, a, [role='menuitem']")
            ) {
              event.currentTarget.hidePopover();
            }
          }}
        >
          <div className="console-actions">
            {actions}

            {resolvedPanelActions.map(({ action, disabled }) => (
              <div className="console-panel-action-entry" key={action.id}>
                {action.separatorBefore && (
                  <div
                    className="console-panel-action-separator"
                    role="separator"
                  />
                )}
                <button
                  type="button"
                  className={
                    action.variant === "danger"
                      ? "console-panel-action console-panel-action-danger"
                      : "console-panel-action"
                  }
                  aria-label={action.ariaLabel}
                  disabled={disabled}
                  onClick={() => {
                    void action.onSelect(panelActionContext);
                  }}
                >
                  {action.icon && (
                    <span className="console-panel-action-icon">
                      {action.icon}
                    </span>
                  )}
                  <span>{action.label}</span>
                </button>
              </div>
            ))}

            {showCopyButton && (
              <button
                type="button"
                className="console-copy-output-button"
                disabled={!hasMessages}
                onClick={copyOutput}
              >
                {icons?.copy === undefined ? (
                  <Copy size={14} aria-hidden="true" />
                ) : (
                  icons.copy
                )}{" "}
                Copy output
              </button>
            )}

            {showClearButton && onClear && (
              <button
                type="button"
                className="console-clear-button"
                disabled={!hasMessages}
                onClick={clear}
              >
                {icons?.clear === undefined ? (
                  <Trash2 size={14} aria-hidden="true" />
                ) : (
                  icons.clear
                )}{" "}
                Clear
              </button>
            )}
          </div>
        </div>
      </div>
    ) : null;
    return wrap(
      typeof header === "function" ? (
        header({
          ...panelElementContext,
          title: resolvedTitle,
          subtitle,
          heading,
          start,
          end,
          actions: actionMenu,
          clear: onClear ? clear : undefined,
          copyOutput: showCopyButton ? copyOutput : undefined,
        })
      ) : (
        <>
          {start}
          {heading}
          {end}
          {actionMenu}
        </>
      ),
    );
  };

  const renderDefaultFrame = () => (
    <article
      className={`console console-panel console-panel-overflow-${outputOverflow} ${className}`.trim()}
      style={style}
      data-console-mode={mode}
      data-console-output-overflow={outputOverflow}
      lang={locale}
      dir={resolvedDirection}
      tabIndex={keyboardShortcuts?.length ? 0 : undefined}
      onKeyDown={handleKeyDown}
    >
      {renderHeader()}

      {renderConsolePanelElements(
        panelElements,
        "before-output",
        panelElementContext,
      )}

      <ConsoleContextMenu
        translations={strings}
        mode={mode}
        hasMessages={hasMessages}
        actions={contextMenuActions}
        messageActions={messageActions}
        copyDisabled={!hasMessages}
        clearDisabled={!hasMessages || !onClear}
        onClear={onClear ? clear : undefined}
      >
        <div
          ref={surfaceRef}
          className="console-surface"
          role="log"
          aria-label={outputLabel ?? resolvedTitle}
          aria-live={announcementMode}
          aria-relevant="additions"
          aria-atomic="false"
          tabIndex={-1}
          onScroll={viewport.updateFromScroll}
        >
          {isEmpty ? (
            renderConsoleEmptyState(emptyStateRenderers, {
              mode,
              hasMessages,
              message: emptyMessage ?? "",
              renderDefault: () => (
                <div className="console-empty">
                  {icons?.empty === undefined ? (
                    <SquareTerminal
                      className="console-empty-icon"
                      size={28}
                      aria-hidden="true"
                    />
                  ) : (
                    icons.empty
                  )}
                  <span>{emptyMessage}</span>
                </div>
              ),
            })
          ) : (
            <>
              {children}
              <div className="console-scroll-end-spacer" aria-hidden="true" />
            </>
          )}
        </div>
      </ConsoleContextMenu>

      {renderConsolePanelElements(
        panelElements,
        "after-output",
        panelElementContext,
      )}
      {renderConsolePanelElements(panelElements, "footer", panelElementContext)}
    </article>
  );

  return renderConsoleFrameDecorators(
    frameDecorators,
    mode,
    renderDefaultFrame,
  );
}

/** A committed source-reference change triggers a notification, not a callback identity change. */
function useInputChange<T>(
  value: T,
  callback: ((value: T) => void) | undefined,
): void {
  const callbackRef = useRef(callback);
  // Keep the latest handler without making replacement a notification trigger.
  useEffect(() => {
    callbackRef.current = callback;
  });
  useEffect(() => {
    callbackRef.current?.(value);
  }, [value]);
}

/** Renders structured console messages and custom message/value renderers. */
function ConsoleMessageMode({
  output,
  messages: messagesProp,
  error: errorProp,
  onMessagesChange,
  filter,
  messageRenderers,
  messageActions,
  panelActions,
  contextMenuActions,
  outputRenderers,
  valueRenderers,
  valueDisplay = "structured",
  virtualize = false,
  detectLinks = true,
  linkProviders,
  addonExtensions,
  data,
  subtitle,
  emptyMessage,
  ...frameProps
}: ConsoleMessageModeProps & ConsoleResolvedAddonProps) {
  const resolvedMessageRenderers = mergeContributions(
    messageRenderers,
    addonExtensions.getAll(
      consoleExtensionPoints.messageRenderer,
    ) as readonly ConsoleMessageRenderer[],
  );
  const resolvedMessageActions = mergeContributions(
    messageActions,
    addonExtensions.getAll(
      consoleExtensionPoints.messageAction,
    ) as readonly ConsoleMessageAction[],
  );
  const resolvedPanelActions = mergeContributions(
    panelActions,
    addonExtensions.getAll(
      consoleExtensionPoints.panelAction,
    ) as readonly ConsolePanelAction[],
  );
  const resolvedContextMenuActions = mergeContributions(
    contextMenuActions,
    addonExtensions.getAll(
      consoleExtensionPoints.contextMenuAction,
    ) as readonly ConsoleContextMenuAction[],
  );
  const resolvedOutputRenderers = mergeContributions(
    outputRenderers,
    addonExtensions.getAll(
      consoleExtensionPoints.outputRenderer,
    ) as readonly ConsoleOutputRenderer[],
  );
  const resolvedValueRenderers = mergeContributions(
    valueRenderers,
    addonExtensions.getAll(
      consoleExtensionPoints.valueRenderer,
    ) as readonly ConsoleValueRenderer[],
  );
  const resolvedLinkProviders = mergeContributions(
    linkProviders,
    addonExtensions.getAll(consoleExtensionPoints.linkProvider),
  );
  const resolvedFrameDecorators = addonExtensions.getAll(
    consoleExtensionPoints.frameDecorator,
  ) as readonly ConsoleFrameDecorator<ReactNode>[];
  const resolvedPanelElements = addonExtensions.getAll(
    consoleExtensionPoints.panelElement,
  ) as readonly ConsolePanelElement<ReactNode>[];
  const resolvedEmptyStateRenderers = addonExtensions.getAll(
    consoleExtensionPoints.emptyStateRenderer,
  ) as readonly ConsoleEmptyStateRenderer<ReactNode>[];
  const resolvedKeyboardShortcuts = addonExtensions.getAll(
    consoleExtensionPoints.keyboardShortcut,
  ) as readonly ConsoleKeyboardShortcut[];
  const resolvedEntryDecorators = addonExtensions.getAll(
    consoleExtensionPoints.outputEntryDecorator,
  ) as readonly ConsoleOutputEntryDecorator<ReactNode>[];
  const resolvedMessageDecorations = addonExtensions.getAll(
    consoleExtensionPoints.messageDecoration,
  ) as readonly ConsoleMessageDecoration<ReactNode>[];
  const addonMessageFilters = addonExtensions.getAll(
    consoleExtensionPoints.messageFilter,
  ) as readonly CoreConsoleMessageFilter[];
  const sourceMessages = messagesProp ?? output?.messages ?? EMPTY_MESSAGES;
  const runtimeError = errorProp ?? output?.error ?? "";
  const messages = useMemo<ConsoleMessageData[]>(
    () =>
      runtimeError
        ? [
            ...sourceMessages,
            { method: "error", data: [runtimeError], depth: 0 },
          ]
        : sourceMessages,
    [runtimeError, sourceMessages],
  );
  const visibleMessages = useMemo(
    () =>
      filter || addonMessageFilters.length > 0
        ? messages.filter((message, index) => {
            const context: ConsoleMessageFilterContext = {
              message,
              index,
              messages,
            };

            return (
              (!filter || filter(context)) &&
              addonMessageFilters.every((addonFilter) => addonFilter(context))
            );
          })
        : messages,
    [addonMessageFilters, filter, messages],
  );

  useEffect(() => {
    data.setSnapshot({
      mode: "console",
      all: messages,
      visible: visibleMessages,
    });
  }, [data, messages, visibleMessages]);

  const [expandedMessages, setExpandedMessages] = useState<
    Map<ConsoleMessageData, number>
  >(() => new Map());

  useInputChange(sourceMessages, onMessagesChange);

  const hasExpandableValues = visibleMessages.some(
    (message) =>
      message.method !== "table" &&
      message.data.some((value) => typeof value === "object" && value !== null),
  );

  const expandAllCollapsed = () => {
    setExpandedMessages((current) => {
      const version = Math.max(0, ...Array.from(current.values())) + 1;

      return new Map(visibleMessages.map((message) => [message, version]));
    });
  };

  const renderMessageRow = (message: ConsoleMessageData, index: number) => {
    const key =
      message.id ?? `${message.method}-${message.timestamp ?? "na"}-${index}`;
    const gutter = renderConsoleMessageDecorations(
      resolvedMessageDecorations,
      "gutter",
      message,
      index,
      visibleMessages,
    );
    const before = renderConsoleMessageDecorations(
      resolvedMessageDecorations,
      "before",
      message,
      index,
      visibleMessages,
    );
    const after = renderConsoleMessageDecorations(
      resolvedMessageDecorations,
      "after",
      message,
      index,
      visibleMessages,
    );
    const badge = renderConsoleMessageDecorations(
      resolvedMessageDecorations,
      "badge",
      message,
      index,
      visibleMessages,
    );
    const overlay = renderConsoleMessageDecorations(
      resolvedMessageDecorations,
      "overlay",
      message,
      index,
      visibleMessages,
    );
    const hasDecorations = Boolean(
      gutter || before || after || badge || overlay,
    );

    const renderedMessage = (
      <ConsoleMessage
        message={message}
        index={index}
        messages={visibleMessages}
        expandAllVersion={expandedMessages.get(message)}
        onExpandAll={hasExpandableValues ? expandAllCollapsed : undefined}
        renderers={resolvedMessageRenderers}
        valueRenderers={resolvedValueRenderers}
        valueDisplay={valueDisplay}
        detectLinks={detectLinks}
        linkProviders={resolvedLinkProviders}
      />
    );

    const renderEntry = () =>
      !hasDecorations ? (
        <div data-console-message-id={message.id ?? `console-${index}`}>
          {renderedMessage}
        </div>
      ) : (
        <div
          className="console-message-extension-shell"
          data-console-message-id={message.id ?? `console-${index}`}
        >
          {before}
          <div className="console-message-extension-row">
            {gutter}
            <div className="console-message-extension-content">
              {renderedMessage}
            </div>
            {badge}
          </div>
          {after}
          {overlay}
        </div>
      );
    return (
      <div key={key}>
        {decorateConsoleOutputEntry(
          resolvedEntryDecorators,
          { mode: "console", message, id: message.id, index },
          renderEntry,
        )}
      </div>
    );
  };
  const renderDefaultOutput = () =>
    virtualize ? (
      <ConsoleVirtualList
        count={visibleMessages.length}
        messageIds={visibleMessages.map(
          (message, index) => message.id ?? `console-${index}`,
        )}
        renderRow={(index) => renderMessageRow(visibleMessages[index]!, index)}
      />
    ) : (
      visibleMessages.map(renderMessageRow)
    );
  const renderedOutput = dispatchOutputRenderer(resolvedOutputRenderers, {
    mode: "console",
    messages: visibleMessages,
    renderDefault: renderDefaultOutput,
  });
  const hasCustomOutput = renderedOutput !== undefined;

  return (
    <ConsoleFrame
      {...frameProps}
      mode="console"
      subtitle={subtitle}
      emptyMessage={
        emptyMessage ??
        resolveConsoleMessages(frameProps.locale, frameProps.translations)
          .emptyConsole
      }
      hasMessages={messages.length > 0}
      isEmpty={visibleMessages.length === 0 && !hasCustomOutput}
      scrollKey={visibleMessages}
      panelActions={resolvedPanelActions}
      contextMenuActions={resolvedContextMenuActions}
      messageActions={resolvedMessageActions}
      frameDecorators={resolvedFrameDecorators}
      panelElements={resolvedPanelElements}
      emptyStateRenderers={resolvedEmptyStateRenderers}
      keyboardShortcuts={resolvedKeyboardShortcuts}
    >
      {hasCustomOutput ? renderedOutput : renderDefaultOutput()}
    </ConsoleFrame>
  );
}

/** Renders ANSI-aware process output with optional structured parsing. */
function ConsoleTerminalMode({
  messages = EMPTY_TERMINAL_OUTPUT,
  onOutputChange,
  parseStructuredOutput = false,
  processControlParsers,
  processors,
  structuredOutputParsers,
  virtualize = false,
  panelActions,
  contextMenuActions,
  outputRenderers,
  valueRenderers,
  detectLinks = true,
  linkProviders,
  addonExtensions,
  data,
  subtitle,
  emptyMessage,
  ...frameProps
}: ConsoleTerminalModeProps & ConsoleResolvedAddonProps) {
  const resolvedProcessControlParsers = mergeContributions(
    processControlParsers,
    addonExtensions.getAll(consoleExtensionPoints.processControlParser),
  );
  const resolvedProcessors = mergeContributions(
    processors,
    addonExtensions.getAll(consoleExtensionPoints.processOutputProcessor),
  );
  const resolvedStructuredOutputParsers = mergeContributions(
    structuredOutputParsers,
    addonExtensions.getAll(consoleExtensionPoints.structuredOutputParser),
  );
  const resolvedProcessOutput = useMemo(
    () =>
      resolveConsoleProcessOutput(
        messages,
        resolvedProcessors,
        resolvedProcessControlParsers,
      ),
    [messages, resolvedProcessControlParsers, resolvedProcessors],
  );
  const resolvedEntries = resolvedProcessOutput.entries;
  useInputChange(messages, onOutputChange);

  useEffect(() => {
    data.setSnapshot({
      mode: "terminal",
      rawEntries: messages,
      all: resolvedEntries,
      visible: resolvedEntries,
      controlEvents: resolvedProcessOutput.controlEvents,
    });
  }, [data, messages, resolvedEntries, resolvedProcessOutput.controlEvents]);
  const resolvedPanelActions = mergeContributions(
    panelActions,
    addonExtensions.getAll(
      consoleExtensionPoints.panelAction,
    ) as readonly ConsolePanelAction[],
  );
  const resolvedContextMenuActions = mergeContributions(
    contextMenuActions,
    addonExtensions.getAll(
      consoleExtensionPoints.contextMenuAction,
    ) as readonly ConsoleContextMenuAction[],
  );
  const resolvedOutputRenderers = mergeContributions(
    outputRenderers,
    addonExtensions.getAll(
      consoleExtensionPoints.outputRenderer,
    ) as readonly ConsoleOutputRenderer[],
  );
  const resolvedValueRenderers = mergeContributions(
    valueRenderers,
    addonExtensions.getAll(
      consoleExtensionPoints.valueRenderer,
    ) as readonly ConsoleValueRenderer[],
  );
  const resolvedLinkProviders = mergeContributions(
    linkProviders,
    addonExtensions.getAll(consoleExtensionPoints.linkProvider),
  );
  const resolvedFrameDecorators = addonExtensions.getAll(
    consoleExtensionPoints.frameDecorator,
  ) as readonly ConsoleFrameDecorator<ReactNode>[];
  const resolvedPanelElements = addonExtensions.getAll(
    consoleExtensionPoints.panelElement,
  ) as readonly ConsolePanelElement<ReactNode>[];
  const resolvedEmptyStateRenderers = addonExtensions.getAll(
    consoleExtensionPoints.emptyStateRenderer,
  ) as readonly ConsoleEmptyStateRenderer<ReactNode>[];
  const resolvedKeyboardShortcuts = addonExtensions.getAll(
    consoleExtensionPoints.keyboardShortcut,
  ) as readonly ConsoleKeyboardShortcut[];
  const resolvedEntryDecorators = addonExtensions.getAll(
    consoleExtensionPoints.outputEntryDecorator,
  ) as readonly ConsoleOutputEntryDecorator<ReactNode>[];
  const renderDefaultOutput = () => (
    <ConsoleResolvedStdout
      resolvedEntries={resolvedEntries}
      virtualize={virtualize}
      entryDecorators={resolvedEntryDecorators}
      parseStructuredOutput={parseStructuredOutput}
      structuredOutputParsers={resolvedStructuredOutputParsers}
      valueRenderers={resolvedValueRenderers}
      detectLinks={detectLinks}
      linkProviders={resolvedLinkProviders}
    />
  );
  const renderedOutput = dispatchOutputRenderer(resolvedOutputRenderers, {
    mode: "terminal",
    entries: messages,
    renderDefault: renderDefaultOutput,
  });
  const hasCustomOutput = renderedOutput !== undefined;

  return (
    <ConsoleFrame
      {...frameProps}
      mode="terminal"
      subtitle={subtitle}
      emptyMessage={
        emptyMessage ??
        resolveConsoleMessages(frameProps.locale, frameProps.translations)
          .emptyTerminal
      }
      hasMessages={messages.length > 0}
      isEmpty={resolvedEntries.length === 0 && !hasCustomOutput}
      scrollKey={resolvedEntries}
      getCopyText={
        virtualize && !hasCustomOutput
          ? () => resolvedEntries.map(({ output }) => output.data).join("\n")
          : undefined
      }
      panelActions={resolvedPanelActions}
      contextMenuActions={resolvedContextMenuActions}
      frameDecorators={resolvedFrameDecorators}
      panelElements={resolvedPanelElements}
      emptyStateRenderers={resolvedEmptyStateRenderers}
      keyboardShortcuts={resolvedKeyboardShortcuts}
    >
      {hasCustomOutput ? renderedOutput : renderDefaultOutput()}
    </ConsoleFrame>
  );
}

/**
 * Renders either structured browser-console output or ANSI process output.
 *
 * Set `mode="terminal"` for terminal-style entries; omit `mode` (or use
 * `"console"`) for structured {@link ConsoleMessageData} messages.
 */
export const Console = forwardRef<ConsoleHandle, ConsoleProps>(function Console(
  { onMount, onModeChange, ...props },
  ref,
) {
  const mode: ConsoleMode = props.mode === "terminal" ? "terminal" : "console";
  const surfaceRef = useRef<HTMLDivElement>(null);
  const viewport = useMemo(
    () => createConsoleViewportController(() => surfaceRef.current),
    [],
  );
  const data = useMemo(() => createConsoleDataController(mode), [mode]);

  useImperativeHandle(ref, () => viewport, [viewport]);

  // Keep callback updates current without repeating the mount notification.
  const onMountRef = useRef(onMount);
  onMountRef.current = onMount;
  const errorCallbackRef = useRef(props.onError);
  errorCallbackRef.current = props.onError;
  const notifyError = useCallback(
    (
      error: unknown,
      context: {
        phase:
          "mount" | "ready" | "addon-activate" | "addon-dispose" | "callback";
        addonId?: string;
      },
    ) => {
      try {
        errorCallbackRef.current?.(error, context);
      } catch {
        // Never recursively report a failure in the error observer.
      }
    },
    [],
  );
  useEffect(() => {
    try {
      const cleanup = onMountRef.current?.(viewport);
      return () => {
        try {
          cleanup?.();
        } catch (error) {
          notifyError(error, { phase: "mount" });
        }
      };
    } catch (error) {
      notifyError(error, { phase: "mount" });
    }
  }, [viewport, notifyError]);

  // A new mode owns a fresh data controller; child effects publish its snapshot
  // before this parent effect reports the committed mode transition.
  const committedMode = useRef(mode);
  const onModeChangeRef = useRef(onModeChange);
  onModeChangeRef.current = onModeChange;
  useEffect(() => {
    const previous = committedMode.current;
    if (previous === mode) return;
    committedMode.current = mode;
    try {
      onModeChangeRef.current?.(mode, previous);
    } catch (error) {
      notifyError(error, { phase: "callback" });
    }
  }, [mode, notifyError]);

  const readyCallbackRef = useRef(props.onReady);
  readyCallbackRef.current = props.onReady;
  const emitReady = useCallback(() => {
    try {
      readyCallbackRef.current?.({
        handle: viewport,
        mode,
        snapshot: data.getSnapshot(),
      });
    } catch (error) {
      notifyError(error, { phase: "ready" });
    }
  }, [viewport, mode, data, notifyError]);

  const addonExtensions = useConsoleAddons(
    props.addons,
    props.disabledAddonIds,
    mode,
    viewport,
    data,
    props.onAddonsReady,
    props.onAddonError,
    emitReady,
    (error, addonId, phase) =>
      notifyError(error, {
        phase: phase === "activate" ? "addon-activate" : "addon-dispose",
        addonId,
      }),
  );
  const resolvedProps = { addonExtensions, data, surfaceRef, viewport };

  const highlightProvider =
    addonExtensions.getAll(consoleExtensionPoints.textHighlightProvider)[0] ??
    null;

  return (
    <ConsoleLocaleContext.Provider
      value={{
        locale: props.locale ?? "en",
        dir: props.dir,
        translations: props.translations,
      }}
    >
      <ConsoleTextHighlightContext.Provider value={highlightProvider}>
        {props.mode === "terminal" ? (
          <ConsoleTerminalMode {...props} {...resolvedProps} />
        ) : (
          <ConsoleMessageMode {...props} {...resolvedProps} />
        )}
      </ConsoleTextHighlightContext.Provider>
    </ConsoleLocaleContext.Provider>
  );
});
