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
  type CSSProperties,
  type PointerEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import type { ConsoleMode } from "@moyarich/console-core";

import {
  resolveConsoleResizeAxes,
  clampConsoleResizeSize,
  type ConsoleResizeDirection,
  type ConsoleResizeEdge,
  type ConsoleResizeSize,
} from "../../headless";
export { resolveConsoleResizeAxes };
export type { ConsoleResizeDirection, ConsoleResizeEdge, ConsoleResizeSize };
export interface ResizableConsoleAddonOptions {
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
  /** Render application-owned grip content for any resize handle. */
  renderHandle?: (context: { axis: "horizontal" | "vertical" | "both"; active: boolean }) => ReactNode;
  /** Optional accessible label overrides for the handles. */
  handleLabels?: Partial<Record<"horizontal" | "vertical" | "both", string>>;
  /** Arrow-key resize increment in px. @default 10 */
  keyboardStep?: number;
  /** Shift-arrow resize increment in px. @default 50 */
  keyboardShiftStep?: number;
  /** Called whenever a drag updates the rendered frame size. */
  onResize?: (size: ConsoleResizeSize) => void;
}

type ResizeAxis = "horizontal" | "vertical" | "both";

interface ResizeDrag {
  axis: ResizeAxis;
  pointerId: number;
  target: HTMLElement;
  startX: number;
  startY: number;
  startWidth: number;
  startHeight: number;
  maxWidth: number;
  maxHeight: number;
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
    defaultWidth = 720,
    defaultHeight = 300,
    minWidth = 320,
    minHeight = 180,
    maxWidth,
    maxHeight,
    horizontalEdge = "end",
    verticalEdge = "end",
    className = "",
    style,
    onResize,
    locale = "en",
    translations,
    renderHandle,
    showCornerHandle = false,
    handleLabels,
    keyboardStep = 10,
    keyboardShiftStep = 50,
  } = options;
  const labels = resolveAddonMessages(locale, translations);
  const axes = resolveConsoleResizeAxes(direction);
  const frameRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<ResizeDrag | null>(null);
  const bodyStyleRef = useRef<{ cursor: string; userSelect: string } | null>(
    null,
  );
  const [width, setWidth] = useState<number | string>(defaultWidth);
  const [height, setHeight] = useState<number | string>(defaultHeight);
  const [activeAxis, setActiveAxis] = useState<ResizeAxis | null>(null);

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

      if (
        drag &&
        event &&
        drag.pointerId === event.pointerId &&
        drag.target.hasPointerCapture(event.pointerId)
      ) {
        drag.target.releasePointerCapture(event.pointerId);
      }

      dragRef.current = null;
      setActiveAxis(null);
      restoreBodyStyles();
    },
    [restoreBodyStyles],
  );

  useEffect(
    () => () => {
      dragRef.current = null;
      restoreBodyStyles();
    },
    [restoreBodyStyles],
  );

  useEffect(() => {
    if (!dragRef.current) {
      return;
    }

    dragRef.current = null;
    setActiveAxis(null);
    restoreBodyStyles();
  }, [direction, restoreBodyStyles]);

  const startResize = (event: PointerEvent<HTMLElement>, axis: ResizeAxis) => {
    event.preventDefault();

    const frame = frameRef.current;
    if (!frame) {
      return;
    }

    const bounds = frame.getBoundingClientRect();
    const parentBounds = frame.parentElement?.getBoundingClientRect();
    const parentMaxWidth = parentBounds?.width ?? Number.POSITIVE_INFINITY;
    const resolvedMaxWidth = Math.min(
      maxWidth ?? parentMaxWidth,
      parentMaxWidth,
    );
    const resolvedMaxHeight = maxHeight ?? Number.POSITIVE_INFINITY;

    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      axis,
      pointerId: event.pointerId,
      target: event.currentTarget,
      startX: event.clientX,
      startY: event.clientY,
      startWidth: bounds.width,
      startHeight: bounds.height,
      maxWidth: resolvedMaxWidth,
      maxHeight: resolvedMaxHeight,
    };
    setActiveAxis(axis);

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

    let nextWidth = drag.startWidth;
    let nextHeight = drag.startHeight;

    if (drag.axis === "horizontal" || drag.axis === "both") {
      const directionMultiplier = horizontalEdge === "end" ? 1 : -1;
      nextWidth = clampConsoleResizeSize(
        drag.startWidth + (event.clientX - drag.startX) * directionMultiplier,
        minWidth,
        drag.maxWidth,
      );
      setWidth(nextWidth);
    }

    if (drag.axis === "vertical" || drag.axis === "both") {
      const directionMultiplier = verticalEdge === "end" ? 1 : -1;
      nextHeight = clampConsoleResizeSize(
        drag.startHeight + (event.clientY - drag.startY) * directionMultiplier,
        minHeight,
        drag.maxHeight,
      );
      setHeight(nextHeight);
    }

    onResize?.({
      width: nextWidth,
      height: nextHeight,
    });
  };

  const resizeWithKeyboard = (
    event: KeyboardEvent<HTMLElement>,
    axis: ResizeAxis,
  ) => {
    const horizontal =
      axis !== "vertical" &&
      (event.key === "ArrowLeft" || event.key === "ArrowRight");
    const vertical =
      axis !== "horizontal" &&
      (event.key === "ArrowUp" || event.key === "ArrowDown");
    const frame = frameRef.current;
    if (!frame || (!horizontal && !vertical)) return;
    event.preventDefault();
    event.stopPropagation();
    const bounds = frame.getBoundingClientRect();
    const parentWidth =
      frame.parentElement?.getBoundingClientRect().width ?? Infinity;
    const step = event.shiftKey ? keyboardShiftStep : keyboardStep;
    let nextWidth = bounds.width;
    let nextHeight = bounds.height;
    if (horizontal) {
      const sign =
        (event.key === "ArrowRight" ? 1 : -1) *
        (horizontalEdge === "end" ? 1 : -1);
      nextWidth = clampConsoleResizeSize(
        bounds.width + sign * step,
        minWidth,
        Math.min(maxWidth ?? parentWidth, parentWidth),
      );
      setWidth(nextWidth);
    }
    if (vertical) {
      const sign =
        (event.key === "ArrowDown" ? 1 : -1) *
        (verticalEdge === "end" ? 1 : -1);
      nextHeight = clampConsoleResizeSize(
        bounds.height + sign * step,
        minHeight,
        maxHeight ?? Infinity,
      );
      setHeight(nextHeight);
    }
    onResize?.({ width: nextWidth, height: nextHeight });
  };

  const renderHorizontalHandle = () => {
    if (!axes.horizontal) {
      return null;
    }

    return (
      <div
        className={`console-resize-handle console-resize-handle-horizontal${activeAxis === "horizontal" ? " console-resize-active" : ""}`}
        role="separator"
        aria-orientation="vertical"
        aria-valuemin={minWidth}
        aria-valuemax={maxWidth}
        aria-valuenow={typeof width === "number" ? width : undefined}
        aria-label={handleLabels?.horizontal ?? labels.horizontal}
        title={handleLabels?.horizontal ?? labels.horizontalTitle}
        tabIndex={0}
        data-console-resize-axis="horizontal"
        onKeyDown={(event) => resizeWithKeyboard(event, "horizontal")}
        data-active={activeAxis === "horizontal" || undefined}
        onPointerDown={(event) => startResize(event, "horizontal")}
        onPointerMove={moveResize}
        onPointerUp={stopResize}
        onPointerCancel={stopResize}
      >
        <span className="console-resize-grip" aria-hidden="true">
          {renderHandle ? renderHandle({ axis: "horizontal", active: activeAxis === "horizontal" }) : null}
        </span>
      </div>
    );
  };

  const renderVerticalHandle = () => {
    if (!axes.vertical) {
      return null;
    }

    return (
      <div
        className={`console-resize-handle console-resize-handle-vertical${activeAxis === "vertical" ? " console-resize-active" : ""}`}
        role="separator"
        aria-orientation="horizontal"
        aria-valuemin={minHeight}
        aria-valuemax={maxHeight}
        aria-valuenow={typeof height === "number" ? height : undefined}
        aria-label={handleLabels?.vertical ?? labels.vertical}
        title={handleLabels?.vertical ?? labels.verticalTitle}
        tabIndex={0}
        data-console-resize-axis="vertical"
        onKeyDown={(event) => resizeWithKeyboard(event, "vertical")}
        data-active={activeAxis === "vertical" || undefined}
        onPointerDown={(event) => startResize(event, "vertical")}
        onPointerMove={moveResize}
        onPointerUp={stopResize}
        onPointerCancel={stopResize}
      >
        <span className="console-resize-grip" aria-hidden="true">
          {renderHandle ? renderHandle({ axis: "vertical", active: activeAxis === "vertical" }) : null}
        </span>
      </div>
    );
  };

  const renderCornerHandle = () => {
    if (direction !== "both" || !showCornerHandle) {
      return null;
    }

    return (
      <div
        className={`console-resize-corner-handle${activeAxis === "both" ? " console-resize-active" : ""}`}
        role="separator"
        aria-label={handleLabels?.both ?? labels.both}
        title={handleLabels?.both ?? labels.bothTitle}
        tabIndex={0}
        data-console-resize-axis="both"
        onKeyDown={(event) => resizeWithKeyboard(event, "both")}
        data-active={activeAxis === "both" || undefined}
        onPointerDown={(event) => startResize(event, "both")}
        onPointerMove={moveResize}
        onPointerUp={stopResize}
        onPointerCancel={stopResize}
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
