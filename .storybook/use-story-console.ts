import type { ConsoleMessageModeProps } from "@moyarich/console";
import {
  createConsoleEventEmitter,
  createConsoleProxy,
  type ConsoleMessageData,
} from "@moyarich/console-core";
import { useEffect, useMemo, useRef } from "react";

/** Keep the proxy's output in Storybook args, including multiple synchronous events. */
export function useStoryConsole(
  args: ConsoleMessageModeProps,
  updateArgs: (args: Partial<ConsoleMessageModeProps>) => void,
  source: string,
) {
  const events = useMemo(() => createConsoleEventEmitter(), []);
  const console = useMemo(
    () => createConsoleProxy({ events, source }),
    [events, source],
  );
  const latest = useRef(args.messages ?? []);

  useEffect(() => {
    latest.current = args.messages ?? [];
  }, [args.messages]);

  useEffect(() => {
    const append = (message: ConsoleMessageData) => {
      latest.current = [...latest.current, message];
      updateArgs({ messages: latest.current });
    };
    const clear = () => {
      latest.current = [];
      updateArgs({ messages: [] });
    };
    events.on("message", append);
    events.on("clear", clear);
    return () => {
      events.off("message", append);
      events.off("clear", clear);
    };
  }, [events, updateArgs]);

  return { console, clear: () => events.emit("clear") };
}
