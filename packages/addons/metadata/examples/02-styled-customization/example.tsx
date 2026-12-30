import { useState } from "react";
import { Console } from "@moyarich/console";
import { createConsoleMetadataAddon } from "@moyarich/console-addon-metadata/react";
import type { ConsoleMessageData } from "@moyarich/console-core";

const messages: ConsoleMessageData[] = [
  { id: "start", method: "log", depth: 0, data: ["Build started"], source: "runner", timestamp: 1767268800000 },
  { id: "warn", method: "warn", depth: 0, data: ["Build warning"], source: "worker", timestamp: 1767268801000 },
];

export default function Example() {
  const [addon] = useState(() => createConsoleMetadataAddon({ renderSource: (source) => <strong>{source}</strong>, renderTimestamp: (timestamp) => <small>{timestamp}</small> }));
  return <Console messages={messages} addons={[addon]} />;
}
