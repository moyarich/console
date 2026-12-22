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
