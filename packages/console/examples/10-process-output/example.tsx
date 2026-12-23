import { Console } from "@moyarich/console";
import type { ConsoleStdoutEntry } from "@moyarich/console-core";
import "@moyarich/console/styles.css";

const messages: ConsoleStdoutEntry[] = [
  { id: "command", data: "$ npm run build", stream: "stdout" },
  {
    id: "building",
    data: "\u001b[36mBuilding for production...\u001b[0m",
    stream: "stdout",
  },
  {
    id: "warning",
    data: "\u001b[33mWarning:\u001b[0m Source maps are disabled.",
    stream: "stderr",
  },
  {
    id: "done",
    data: "\u001b[32m✓ Build completed in 1.18s\u001b[0m",
    stream: "stdout",
  },
];

export default function ProcessOutputExample() {
  return (
    <Console
      mode="terminal"
      title="Build output"
      messages={messages}
      style={{ height: 240 }}
    />
  );
}
