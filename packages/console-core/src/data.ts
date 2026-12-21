import EventEmitter from "eventemitter3";
import type {
  ConsoleDataService,
  ConsoleDataSnapshot,
  ConsoleMessageData,
  ConsoleMode,
  ConsoleProcessViewEntry,
  ConsoleStdoutEntry,
} from "./index";
/** Internal mutable controller owned by the React console host. */
export interface ConsoleDataController extends ConsoleDataService {
  setSnapshot(snapshot: ConsoleDataSnapshot): void;
}

const EMPTY_MESSAGES: readonly ConsoleMessageData[] = [];
const EMPTY_PROCESS_ENTRIES: readonly ConsoleProcessViewEntry[] = [];
const EMPTY_RAW_ENTRIES: readonly (ConsoleStdoutEntry | string)[] = [];

function createEmptySnapshot(mode: ConsoleMode): ConsoleDataSnapshot {
  return mode === "terminal"
    ? {
        mode: "terminal",
        rawEntries: EMPTY_RAW_ENTRIES,
        all: EMPTY_PROCESS_ENTRIES,
        visible: EMPTY_PROCESS_ENTRIES,
        controlEvents: [],
      }
    : {
        mode: "console",
        all: EMPTY_MESSAGES,
        visible: EMPTY_MESSAGES,
      };
}

/** Creates the logical-data controller used by the React console host. */
export function createConsoleDataController(
  mode: ConsoleMode,
): ConsoleDataController {
  let snapshot = createEmptySnapshot(mode);
  // Every Console owns a distinct emitter; no events leak across instances.
  const events = new EventEmitter<{ change: () => void }>();

  return {
    getSnapshot() {
      return snapshot;
    },

    setSnapshot(nextSnapshot) {
      if (snapshot === nextSnapshot) return;
      snapshot = nextSnapshot;

      // Snapshot observers are decoupled from the producer via EventEmitter3.
      events.emit("change");
    },

    subscribe(listener) {
      events.on("change", listener);

      return {
        dispose() {
          events.off("change", listener);
        },
      };
    },
  };
}
