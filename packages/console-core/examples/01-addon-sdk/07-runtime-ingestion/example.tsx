import { useEffect, useState } from "react";
import { Console } from "@moyarich/console";
import {
  createConsoleEventEmitter,
  createConsoleEventIngestor,
  createConsoleMessageBuffer,
  type ConsoleMessageData,
} from "@moyarich/console-core";

export default function Example() {
  const [messages, setMessages] = useState<ConsoleMessageData[]>([]);

  useEffect(() => {
    const events = createConsoleEventEmitter();
    const ingest = createConsoleEventIngestor(events);
    const buffer = createConsoleMessageBuffer(events, {
      maxMessages: 3,
      batchInterval: 16,
    });
    const subscription = buffer.subscribe(() => {
      setMessages([...buffer.getSnapshot()]);
    });

    for (let index = 1; index <= 5; index += 1) {
      ingest({
        type: "message",
        message: {
          method: "log",
          data: [`Runtime event ${index}`],
          depth: 0,
          source: "worker",
        },
      });
    }
    buffer.flush();

    return () => {
      subscription.dispose();
      buffer.dispose();
    };
  }, []);

  return <Console messages={messages} />;
}
