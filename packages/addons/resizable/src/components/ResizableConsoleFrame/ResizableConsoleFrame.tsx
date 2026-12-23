import {
  resolveAddonMessages,
  type AddonTranslations,
} from "../../localization";
import "./ResizableConsoleFrame.css";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type PointerEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import type { ConsoleMode } from "@moyarich/console-core";

import {
  resolveConsoleResizeAxes,
  createConsoleResizeController,
  type ConsoleResizeControllerOptions,
  type ConsoleResizeAxis,
  type ConsoleResizeDirection,
  type ConsoleResizeEdge,
  type ConsoleResizeSize,
} from "../../headless";
export { resolveConsoleResizeAxes };
export type { ConsoleResizeDirection, ConsoleResizeEdge, ConsoleResizeSize };
export interface ResizableConsoleAddonOptions extends ConsoleResizeControllerOptions {
  locale?: string;
  translations?: AddonTranslations;
  /** Resize axis. Logical block/inline map to vertical/horizontal in the default writing mode. @default "both" */
  direction?: ConsoleResizeDirection;
  /** Initial width used when horizontal resizing is active. @default 720 */
  defaultWidth?: number | string;
  /** Initial height used when vertical resizing is active. @default 300 */
  defaultHeight?: number | string;
  /** Minimum width while dragging. @default 320 */
  minWidth?: number;
  /** Minimum height while dragging. @default 180 */
  minHeight?: number;
  /** Optional maximum width while dragging. The parent width is always respected. */
  maxWidth?: number;
  /** Optional maximum height while dragging. */
  maxHeight?: number;
  /** Physical edge that owns the horizontal resize handle. @default "end" */
  horizontalEdge?: ConsoleResizeEdge;
  /** Physical edge that owns the vertical resize handle. @default "end" */
  verticalEdge?: ConsoleResizeEdge;
  /** Additional class name applied to the addon-owned frame. */
  className?: string;
  /** Additional inline styles and CSS custom-property overrides applied to the addon-owned frame. */
  style?: CSSProperties;
  /** Show the diagonal corner grip when both axes are enabled. @default false */
  showCornerHandle?: boolean;
  /** Replace default grip markup and styling. The outer accessible drag target remains owned by the frame. Return decorative, non-interactive content. */
  renderHandle?: (context: { axis: "horizontal" | "vertical" | "both"; active: boolean }) => ReactNode;
  /** Optional accessible label overrides for the handles. */
  handleLabels?: Partial<Record<"horizontal" | "vertical" | "both", string>>;
  handleClassNames?: Partial<Record<ConsoleResizeAxis, string>>;
  handleStyles?: Partial<Record<ConsoleResizeAxis, CSSProperties>>;
  /** Arrow-key resize increment in px. @default 10 */
  keyboardStep?: number;
  /** Shift-arrow resize increment in px. @default 50 */
  keyboardShiftStep?: number;
  /** Called whenever a drag updates the rendered frame size. */
  onResize?: (size: ConsoleResizeSize) => void;
}

type ResizeAxis = ConsoleResizeAxis;

interface ResizeDrag {
  pointerId: number;
  target: HTMLElement;
}

export interface ResizableConsoleFrameProps {
  mode: ConsoleMode;
  options: ResizableConsoleAddonOptions;
  children: ReactNode;
}

function getCornerCursor(
  horizontalEdge: ConsoleResizeEdge,
  verticalEdge: ConsoleResizeEdge,
) {
  return horizontalEdge === verticalEdge ? "nwse-resize" : "nesw-resize";
}

function toCssSize(value: number | string) {
  return typeof value === "number" ? `${value}px` : value;
}

export function ResizableConsoleFrame({
  mode,
  options,
  children,
}: ResizableConsoleFrameProps) {
  const {
    direction = "both",
    minWidth = 320,
    minHeight = 180,
    maxWidth,
    maxHeight,
    horizontalEdge = "end",
    verticalEdge = "end",
    className = "",
    style,
    locale = "en",
    translations,
    renderHandle,
    showCornerHandle = false,
    handleLabels,
    handleClassNames,
    handleStyles,
  } = options;
  const labels = resolveAddonMessages(locale, translations);
  const axes = resolveConsoleResizeAxes(direction);
  const frameRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<ResizeDrag | null>(null);
  const bodyStyleRef = useRef<{ cursor: string; userSelect: string } | null>(
    null,
  );
  const [controller] = useState(() => createConsoleResizeController(options));
  const { width, height, activeAxis } = useSyncExternalStore(
    controller.subscribe,
    controller.getState,
    controller.getState,
  );

  useEffect(() => {
    controller.configure(options);
  }, [controller, options]);

  const restoreBodyStyles = useCallback(() => {
    if (typeof document === "undefined" || !bodyStyleRef.current) {
      return;
    }

    document.body.style.cursor = bodyStyleRef.current.cursor;
    document.body.style.userSelect = bodyStyleRef.current.userSelect;
    bodyStyleRef.current = null;
  }, []);

  const stopResize = useCallback(
    (event?: PointerEvent<HTMLElement>) => {
      const drag = dragRef.current;

      if (event && drag?.pointerId !== event.pointerId) return;
      if (drag?.target.hasPointerCapture(drag.pointerId)) {
        drag.target.releasePointerCapture(drag.pointerId);
      }

      dragRef.current = null;
      controller.endResize();
      restoreBodyStyles();
    },
    [controller, restoreBodyStyles],
  );

  useEffect(
    () => () => {
      dragRef.current = null;
      controller.endResize();
      restoreBodyStyles();
    },
    [controller, restoreBodyStyles],
  );

  useEffect(() => {
    stopResize();
  }, [direction, horizontalEdge, verticalEdge, stopResize]);

  const startResize = (event: PointerEvent<HTMLElement>, axis: ResizeAxis) => {
    event.preventDefault();

    const frame = frameRef.current;
    if (!frame) {
      return;
    }

    const bounds = frame.getBoundingClientRect();
    if (!controller.startResize(axis, { x: event.clientX, y: event.clientY }, {
      width: bounds.width,
      height: bounds.height,
      parentWidth: frame.parentElement?.getBoundingClientRect().width,
    })) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { pointerId: event.pointerId, target: event.currentTarget };

    if (typeof document !== "undefined") {
      bodyStyleRef.current = {
        cursor: document.body.style.cursor,
        userSelect: document.body.style.userSelect,
      };

      document.body.style.cursor =
        axis === "both"
          ? getCornerCursor(horizontalEdge, verticalEdge)
          : axis === "horizontal"
            ? "col-resize"
            : "row-resize";
      document.body.style.userSelect = "none";
    }
  };

  const moveResize = (event: PointerEvent<HTMLElement>) => {
    const drag = dragRef.current;

    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }

    controller.moveResize({ x: event.clientX, y: event.clientY });
  };

  const resizeWithKeyboard = (
    event: KeyboardEvent<HTMLElement>,
    axis: ResizeAxis,
  ) => {
    const frame = frameRef.current;
    if (!frame) return;
    const bounds = frame.getBoundingClientRect();
    if (controller.resizeWithKeyboard(axis, event.key, event.shiftKey, {
      width: bounds.width,
      height: bounds.height,
      parentWidth: frame.parentElement?.getBoundingClientRect().width,
    })) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  const renderHorizontalHandle = () => {
    if (!axes.horizontal) {
      return null;
    }

    return (
      <div
        className={`console-resize-handle console-resize-handle-horizontal${activeAxis === "horizontal" ? " console-resize-active" : ""} ${handleClassNames?.horizontal ?? ""}`.trim()}
        role="separator"
        aria-orientation="vertical"
        aria-valuemin={minWidth}
        aria-valuemax={maxWidth}
        aria-valuenow={typeof width === "number" ? width : undefined}
        aria-label={handleLabels?.horizontal ?? labels.horizontal}
        title={handleLabels?.horizontal ?? labels.horizontalTitle}
        tabIndex={0}
        data-console-resize-axis="horizontal"
        style={handleStyles?.horizontal}
        onKeyDown={(event) => resizeWithKeyboard(event, "horizontal")}
        data-active={activeAxis === "horizontal" || undefined}
        onPointerDown={(event) => startResize(event, "horizontal")}
        onPointerMove={moveResize}
        onPointerUp={stopResize}
        onPointerCancel={stopResize}
        onLostPointerCapture={stopResize}
      >
        {renderHandle ? (
          renderHandle({ axis: "horizontal", active: activeAxis === "horizontal" })
        ) : (
          <span className="console-resize-grip" aria-hidden="true" />
        )}
      </div>
    );
  };

  const renderVerticalHandle = () => {
    if (!axes.vertical) {
      return null;
    }

    return (
      <div
        className={`console-resize-handle console-resize-handle-vertical${activeAxis === "vertical" ? " console-resize-active" : ""} ${handleClassNames?.vertical ?? ""}`.trim()}
        role="separator"
        aria-orientation="horizontal"
        aria-valuemin={minHeight}
        aria-valuemax={maxHeight}
        aria-valuenow={typeof height === "number" ? height : undefined}
        aria-label={handleLabels?.vertical ?? labels.vertical}
        title={handleLabels?.vertical ?? labels.verticalTitle}
        tabIndex={0}
        data-console-resize-axis="vertical"
        style={handleStyles?.vertical}
        onKeyDown={(event) => resizeWithKeyboard(event, "vertical")}
        data-active={activeAxis === "vertical" || undefined}
        onPointerDown={(event) => startResize(event, "vertical")}
        onPointerMove={moveResize}
        onPointerUp={stopResize}
        onPointerCancel={stopResize}
        onLostPointerCapture={stopResize}
      >
        {renderHandle ? (
          renderHandle({ axis: "vertical", active: activeAxis === "vertical" })
        ) : (
          <span className="console-resize-grip" aria-hidden="true" />
        )}
      </div>
    );
  };

  const renderCornerHandle = () => {
    if (direction !== "both" || !showCornerHandle) {
      return null;
    }

    return (
      <div
        className={`console-resize-corner-handle${activeAxis === "both" ? " console-resize-active" : ""} ${handleClassNames?.both ?? ""}`.trim()}
        role="separator"
        aria-label={handleLabels?.both ?? labels.both}
        title={handleLabels?.both ?? labels.bothTitle}
        tabIndex={0}
        data-console-resize-axis="both"
        style={handleStyles?.both}
        onKeyDown={(event) => resizeWithKeyboard(event, "both")}
        data-active={activeAxis === "both" || undefined}
        onPointerDown={(event) => startResize(event, "both")}
        onPointerMove={moveResize}
        onPointerUp={stopResize}
        onPointerCancel={stopResize}
        onLostPointerCapture={stopResize}
      >
        {renderHandle ? renderHandle({ axis: "both", active: activeAxis === "both" }) : <span className="console-resize-corner-grip" aria-hidden="true" />}
      </div>
    );
  };

  return (
    <div
      ref={frameRef}
      className={[
        "console-resizable-frame",
        axes.horizontal && "console-resize-width",
        axes.vertical && "console-resize-height",
        axes.horizontal && (horizontalEdge === "end" ? "console-resize-gutter-right" : "console-resize-gutter-left"),
        axes.vertical && (verticalEdge === "end" ? "console-resize-gutter-bottom" : "console-resize-gutter-top"),
        className,
      ].filter(Boolean).join(" ")}
      data-console-resize-direction={direction}
      data-console-resize-horizontal-edge={horizontalEdge}
      data-console-resize-vertical-edge={verticalEdge}
      data-console-mode={mode}
      style={
        {
          "--_mr-console-resizable-width": toCssSize(width),
          "--_mr-console-resizable-height": toCssSize(height),
          "--_mr-console-resizable-min-width": `${minWidth}px`,
          "--_mr-console-resizable-min-height": `${minHeight}px`,
          "--_mr-console-resizable-max-width":
            maxWidth === undefined ? "100%" : `${maxWidth}px`,
          "--_mr-console-resizable-max-height":
            maxHeight === undefined ? "100%" : `${maxHeight}px`,
          ...style,
        } as CSSProperties
      }
    >
      <div className="console-resizable-frame-content">{children}</div>

      {renderHorizontalHandle()}
      {renderVerticalHandle()}
      {renderCornerHandle()}
    </div>
  );
}
