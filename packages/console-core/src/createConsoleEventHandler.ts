import type { ConsoleEvent } from "./index";
import { isConsoleEvent } from "./envelope";
import type { ConsoleEventEmitter } from "./createConsoleEventEmitter";

type ConsoleEventHandlers = {
  [K in ConsoleEvent["type"]]: (
    event: Extract<ConsoleEvent, { type: K }>,
  ) => void;
};

/**
 * Creates a transport-facing handler that forwards a discriminated
 * {@link ConsoleEvent} into a {@link ConsoleEventEmitter}.
 */
export function createConsoleEventHandler(events: ConsoleEventEmitter) {
  const handlers: ConsoleEventHandlers = {
    message: (event) => {
      events.emit("message", event.message);
    },
    clear: () => {
      events.emit("clear");
    },
  };

  return (event: ConsoleEvent) => {
    const handler = handlers[event.type] as (event: ConsoleEvent) => void;
    handler(event);
  };
}

/** Accepts external runtime events without requiring a transport envelope. */
export function createConsoleEventIngestor(events: ConsoleEventEmitter) {
  const handle = createConsoleEventHandler(events);
  return (value: unknown): boolean => {
    if (!isConsoleEvent(value)) return false;
    handle(value);
    return true;
  };
}
