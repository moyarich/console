import { useRef, useState, useSyncExternalStore } from "react";
import { createConsoleResizeController, type ConsoleResizeAxis } from "@moyarich/console-addon-resizable/headless";
import "./example.css";

export default function Example() {
  const [controller] = useState(() => createConsoleResizeController({
    defaultWidth: 420,
    defaultHeight: 220,
    minWidth: 160,
    minHeight: 120,
    maxHeight: 400,
  }));
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState);
  const frame = useRef<HTMLDivElement>(null);
  const pointer = useRef<number | null>(null);

  function measure() {
    const node = frame.current;
    if (!node) return null;
    const bounds = node.getBoundingClientRect();
    return { width: bounds.width, height: bounds.height, parentWidth: node.parentElement?.clientWidth };
  }

  function handle(axis: ConsoleResizeAxis, label: string, className: string) {
    return (
      <button
        type="button"
        className={`mr-resize-demo-handle ${className}${state.activeAxis === axis ? " mr-resize-demo-active" : ""}`}
        aria-label={label}
        onPointerDown={(event) => {
          const bounds = measure();
          if (!bounds || event.button !== 0 || pointer.current !== null) return;
          if (controller.startResize(axis, { x: event.clientX, y: event.clientY }, bounds)) {
            pointer.current = event.pointerId;
            event.currentTarget.setPointerCapture(event.pointerId);
          }
        }}
        onPointerMove={(event) => {
          if (pointer.current === event.pointerId) controller.moveResize({ x: event.clientX, y: event.clientY });
        }}
        onPointerUp={(event) => {
          if (pointer.current !== event.pointerId) return;
          pointer.current = null;
          controller.endResize();
          if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
        }}
        onPointerCancel={(event) => {
          if (pointer.current === event.pointerId) {
            pointer.current = null;
            controller.endResize();
          }
        }}
        onLostPointerCapture={(event) => {
          if (pointer.current === event.pointerId) {
            pointer.current = null;
            controller.endResize();
          }
        }}
        onKeyDown={(event) => {
          const bounds = measure();
          if (bounds && controller.resizeWithKeyboard(axis, event.key, event.shiftKey, bounds)) event.preventDefault();
        }}
      />
    );
  }

  return (
    <div className="mr-resize-demo">
      <output>{state.width} × {state.height} px</output>
      <div ref={frame} className="mr-resize-demo-frame" style={{ width: state.width, height: state.height }}>
        <div className="mr-resize-demo-content">
          <p>Application-owned content</p>
          <pre>console.log("Headless resize");</pre>
        </div>
        {handle("horizontal", "Resize width", "mr-resize-demo-width")}
        {handle("vertical", "Resize height", "mr-resize-demo-height")}
      </div>
    </div>
  );
}
