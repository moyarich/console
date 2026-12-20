import {
  createConsoleEventEmitter,
  createConsoleProxy,
} from "@moyarich/console-core";

export function createEventRuntime() {
  const events = createConsoleEventEmitter();
  const console = createConsoleProxy({
    events,
    source: "host-owned-state",
  });

  return { events, console };
}
