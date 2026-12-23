export type ConsoleResizeDirection =
  "vertical" | "horizontal" | "both" | "block" | "inline";

export type ConsoleResizeEdge = "start" | "end";

export interface ConsoleResizeSize {
  width: number;
  height: number;
}

interface ResizeAxes {
  horizontal: boolean;
  vertical: boolean;
}

export function resolveConsoleResizeAxes(
  direction: ConsoleResizeDirection,
): ResizeAxes {
  return {
    horizontal:
      direction === "horizontal" ||
      direction === "both" ||
      direction === "inline",
    vertical:
      direction === "vertical" || direction === "both" || direction === "block",
  };
}

export function clampConsoleResizeSize(
  value: number,
  min: number,
  max: number,
) {
  return Math.min(Math.max(value, min), Math.max(min, max));
}

export type ConsoleResizeAxis = "horizontal" | "vertical" | "both";

export interface ConsoleResizeControllerOptions {
  direction?: ConsoleResizeDirection;
  defaultWidth?: number | string;
  defaultHeight?: number | string;
  minWidth?: number;
  minHeight?: number;
  maxWidth?: number;
  maxHeight?: number;
  horizontalEdge?: ConsoleResizeEdge;
  verticalEdge?: ConsoleResizeEdge;
  keyboardStep?: number;
  keyboardShiftStep?: number;
  onResize?: (size: ConsoleResizeSize) => void;
}

export interface ConsoleResizeState {
  readonly width: number | string;
  readonly height: number | string;
  readonly activeAxis: ConsoleResizeAxis | null;
}

export interface ConsoleResizePoint {
  x: number;
  y: number;
}

/** Host measurements, independent of DOM or rendering framework. */
export interface ConsoleResizeMeasurement extends ConsoleResizeSize {
  parentWidth?: number;
}

export function createConsoleResizeController(
  initialOptions: ConsoleResizeControllerOptions = {},
) {
  let options = initialOptions;
  let state: ConsoleResizeState = {
    width: options.defaultWidth ?? 720,
    height: options.defaultHeight ?? 300,
    activeAxis: null,
  };
  const listeners = new Set<() => void>();
  let drag: {
    axis: ConsoleResizeAxis;
    point: ConsoleResizePoint;
    measurement: ConsoleResizeMeasurement;
  } | null = null;

  function publish(next: ConsoleResizeState) {
    state = next;
    for (const listener of listeners) listener();
  }

  function enabled(axis: ConsoleResizeAxis) {
    const axes = resolveConsoleResizeAxes(options.direction ?? "both");
    return axis === "both"
      ? axes.horizontal && axes.vertical
      : axis === "horizontal" ? axes.horizontal : axes.vertical;
  }

  function apply(
    measurement: ConsoleResizeMeasurement,
    delta: Partial<ConsoleResizeSize>,
  ) {
    const axes = resolveConsoleResizeAxes(options.direction ?? "both");
    const horizontal = axes.horizontal && delta.width !== undefined;
    const vertical = axes.vertical && delta.height !== undefined;
    if (!horizontal && !vertical) return;
    const maxWidth = Math.min(options.maxWidth ?? Infinity, measurement.parentWidth ?? Infinity);
    const maxHeight = options.maxHeight ?? Infinity;
    const width = horizontal
      ? clampConsoleResizeSize(measurement.width + (delta.width ?? 0), Math.min(options.minWidth ?? 320, maxWidth), maxWidth)
      : measurement.width;
    const height = vertical
      ? clampConsoleResizeSize(measurement.height + (delta.height ?? 0), Math.min(options.minHeight ?? 180, maxHeight), maxHeight)
      : measurement.height;
    publish({ ...state, width: horizontal ? width : state.width, height: vertical ? height : state.height });
    options.onResize?.({ width, height });
  }

  function endResize() {
    drag = null;
    if (state.activeAxis !== null) publish({ ...state, activeAxis: null });
  }

  return {
    getState: () => state,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
    configure(next: ConsoleResizeControllerOptions) {
      options = next;
      if (drag && !enabled(drag.axis)) endResize();
    },
    startResize(axis: ConsoleResizeAxis, point: ConsoleResizePoint, measurement: ConsoleResizeMeasurement) {
      if (drag || !enabled(axis)) return false;
      drag = { axis, point: { ...point }, measurement: { ...measurement } };
      publish({ ...state, activeAxis: axis });
      return true;
    },
    moveResize(point: ConsoleResizePoint) {
      if (!drag) return;
      apply(drag.measurement, {
        ...(drag.axis !== "vertical" ? { width: (point.x - drag.point.x) * (options.horizontalEdge === "start" ? -1 : 1) } : {}),
        ...(drag.axis !== "horizontal" ? { height: (point.y - drag.point.y) * (options.verticalEdge === "start" ? -1 : 1) } : {}),
      });
    },
    endResize,
    resizeBy(delta: Partial<ConsoleResizeSize>, measurement: ConsoleResizeMeasurement) {
      apply(measurement, delta);
    },
    resizeWithKeyboard(axis: ConsoleResizeAxis, key: string, shift: boolean, measurement: ConsoleResizeMeasurement) {
      if (!enabled(axis)) return false;
      const step = shift ? options.keyboardShiftStep ?? 50 : options.keyboardStep ?? 10;
      if (axis !== "vertical" && (key === "ArrowLeft" || key === "ArrowRight")) {
        apply(measurement, { width: step * (key === "ArrowRight" ? 1 : -1) * (options.horizontalEdge === "start" ? -1 : 1) });
        return true;
      }
      if (axis !== "horizontal" && (key === "ArrowUp" || key === "ArrowDown")) {
        apply(measurement, { height: step * (key === "ArrowDown" ? 1 : -1) * (options.verticalEdge === "start" ? -1 : 1) });
        return true;
      }
      return false;
    },
  };
}

export type ConsoleResizeController = ReturnType<typeof createConsoleResizeController>;
