import type { ConsoleDisposable, ConsoleMessageData } from "./index";
import type { ConsoleEventEmitter } from "./createConsoleEventEmitter";

export interface ConsoleMessageBufferOptions {
  /** Maximum retained messages. Defaults to unlimited. */
  maxMessages?: number;
  /** Notification delay in milliseconds. Defaults to synchronous delivery. */
  batchInterval?: number;
}

export interface ConsoleMessageBuffer extends ConsoleDisposable {
  getSnapshot(): readonly ConsoleMessageData[];
  subscribe(listener: () => void): ConsoleDisposable;
  clear(): void;
  flush(): void;
}

/** Retains messages from an existing event emitter without intercepting console methods. */
export function createConsoleMessageBuffer(
  events: ConsoleEventEmitter,
  { maxMessages = Infinity, batchInterval = 0 }: ConsoleMessageBufferOptions = {},
): ConsoleMessageBuffer {
  if (maxMessages !== Infinity && (!Number.isSafeInteger(maxMessages) || maxMessages < 0)) {
    throw new RangeError("maxMessages must be a nonnegative safe integer or Infinity.");
  }
  if (!Number.isFinite(batchInterval) || batchInterval < 0 || batchInterval > 2147483647) {
    throw new RangeError("batchInterval must be a supported nonnegative timer delay.");
  }

  let snapshot: readonly ConsoleMessageData[] = [];
  let pending: ConsoleMessageData[] = [];
  let timer: ReturnType<typeof setTimeout> | undefined;
  let disposed = false;
  const listeners = new Set<() => void>();

  const notify = () => {
    for (const listener of Array.from(listeners)) listener();
  };

  const flush = () => {
    if (timer !== undefined) clearTimeout(timer);
    timer = undefined;
    if (disposed || pending.length === 0) return;
    const next = [...snapshot, ...pending];
    pending = [];
    snapshot = maxMessages === Infinity ? next : next.slice(Math.max(0, next.length - maxMessages));
    notify();
  };

  const append = (message: ConsoleMessageData) => {
    if (disposed || maxMessages === 0) return;
    pending.push(message);
    if (pending.length > maxMessages) pending = pending.slice(-maxMessages);
    if (batchInterval === 0) flush();
    else if (timer === undefined) timer = setTimeout(flush, batchInterval);
  };

  const clear = () => {
    if (disposed) return;
    if (timer !== undefined) clearTimeout(timer);
    timer = undefined;
    pending = [];
    if (snapshot.length === 0) return;
    snapshot = [];
    notify();
  };

  events.on("message", append);
  events.on("clear", clear);

  return {
    getSnapshot: () => snapshot,
    subscribe(listener) {
      if (!disposed) listeners.add(listener);
      return { dispose: () => { listeners.delete(listener); } };
    },
    clear,
    flush,
    dispose() {
      if (disposed) return;
      disposed = true;
      events.off("message", append);
      events.off("clear", clear);
      if (timer !== undefined) clearTimeout(timer);
      timer = undefined;
      pending = [];
      listeners.clear();
    },
  };
}
