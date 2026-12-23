import { describe, expect, it } from "vitest";
import { createConsoleResizeController } from "../../src/headless";

describe("headless resize controller", () => {
  const measurement = { width: 720, height: 300, parentWidth: 800 };

  it("tracks drag state and clamps dimensions", () => {
    const controller = createConsoleResizeController();
    const states: unknown[] = [];
    const unsubscribe = controller.subscribe(() => states.push(controller.getState()));
    expect(controller.startResize("both", { x: 0, y: 0 }, measurement)).toBe(true);
    controller.moveResize({ x: 200, y: -200 });
    expect(controller.getState()).toEqual({ width: 800, height: 180, activeAxis: "both" });
    controller.endResize();
    expect(controller.getState().activeAxis).toBeNull();
    unsubscribe();
    expect(states).toHaveLength(3);
  });

  it("respects start edges and keyboard increments", () => {
    const controller = createConsoleResizeController({ horizontalEdge: "start", keyboardShiftStep: 40 });
    expect(controller.resizeWithKeyboard("horizontal", "ArrowLeft", true, measurement)).toBe(true);
    expect(controller.getState().width).toBe(760);
    expect(controller.resizeWithKeyboard("horizontal", "ArrowDown", false, measurement)).toBe(false);
  });

  it("rejects disabled axes and concurrent drags", () => {
    const controller = createConsoleResizeController({ direction: "vertical" });
    expect(controller.startResize("horizontal", { x: 0, y: 0 }, measurement)).toBe(false);
    expect(controller.startResize("vertical", { x: 0, y: 0 }, measurement)).toBe(true);
    expect(controller.startResize("vertical", { x: 1, y: 1 }, measurement)).toBe(false);
    controller.configure({ direction: "horizontal" });
    expect(controller.getState().activeAxis).toBeNull();
  });

  it("respects a parent narrower than the configured minimum", () => {
    const controller = createConsoleResizeController();
    controller.resizeBy({ width: 100 }, { width: 200, height: 300, parentWidth: 200 });
    expect(controller.getState().width).toBe(200);
  });
});
