import { useRef, useState, useSyncExternalStore } from "react";
import { createConsoleResizeController, type ConsoleResizeAxis } from "@moyarich/console-addon-resizable/headless";
import "./example.css";

export default function Example() {
  const [controller] = useState(() => createConsoleResizeController({
    defaultWidth: 480,
    defaultHeight: 240,
    minWidth: 220,
    minHeight: 160,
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
      <div
        role="separator"
        tabIndex={0}
        aria-orientation={axis === "horizontal" ? "vertical" : "horizontal"}
        aria-valuenow={Number(axis === "horizontal" ? state.width : state.height)}
        className={`mr-resize-demo-handle ${className}${state.activeAxis === axis ? " mr-resize-demo-active" : ""}`}
        aria-label={label}
        onPointerDown={(event) => {
          const bounds = measure();
          if (!bounds || event.button !== 0 || pointer.current !== null) return;
          if (controller.startResize(axis, { x: event.clientX, y: event.clientY }, bounds)) {
            pointer.current = event.pointerId;
            event.preventDefault();
            event.currentTarget.focus();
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
    <section className="mr-resize-demo" aria-label="Headless resize playground">
      <header className="mr-resize-demo-toolbar">
        <div>
          <strong>Resize playground</strong>
          <small>Drag the edges or use the arrow keys.</small>
        </div>
        <div className="mr-resize-demo-actions">
          <output aria-label="Frame dimensions">{state.width} × {state.height} px</output>
          <button type="button" className="mr-resize-demo-reset" onClick={() => {
            const bounds = measure();
            if (bounds) controller.resizeBy({ width: 480 - bounds.width, height: 240 - bounds.height }, bounds);
          }}>Reset</button>
        </div>
      </header>
      <div className="mr-resize-demo-stage">
        <div ref={frame} className="mr-resize-demo-frame" style={{ width: state.width, height: state.height }}>
          <div className="mr-resize-demo-content">
            <header className="mr-resize-demo-panel-header">
              <strong>Console</strong>
              <span>3 messages</span>
            </header>
            <div className="mr-resize-demo-logs">
              <div><span className="mr-resize-demo-level">LOG</span><span className="mr-resize-demo-message">Application initialized</span></div>
              <div><span className="mr-resize-demo-level">INFO</span><span className="mr-resize-demo-message">Resize controller ready</span></div>
              <div><span className="mr-resize-demo-level mr-resize-demo-warn">WARN</span><span className="mr-resize-demo-message">Preview mode enabled</span></div>
            </div>
          </div>
          {handle("horizontal", "Resize width", "mr-resize-demo-width")}
          {handle("vertical", "Resize height", "mr-resize-demo-height")}
        </div>
      </div>
      <footer className="mr-resize-demo-footer">
        <span>{state.activeAxis ? "Resizing…" : "Ready to resize"}</span>
        <span><kbd>Shift</kbd> + arrow for larger steps</span>
      </footer>
    </section>
  );
}
