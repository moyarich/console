import "@moyarich/console/styles.css";
import { useMemo } from "react";
import { Console } from "@moyarich/console";
import type { ConsoleMessageData } from "@moyarich/console-core";
import { createConsoleNavigationAddon } from "@moyarich/console-addon-navigation";

const messages: ConsoleMessageData[] = [
  { id: "start", method: "log", data: ["Starting"], depth: 0 },
  { id: "warning", method: "warn", data: ["Slow request"], depth: 0 },
  { id: "error", method: "error", data: ["Request failed"], depth: 0 },
];

export default function NavigationExample() {
  const addon = useMemo(() => createConsoleNavigationAddon(), []);

  return (
    <div>
      <button type="button" onClick={() => addon.controller.nextWarning()}>
        Next warning
      </button>
      <button type="button" onClick={() => addon.controller.nextError()}>
        Next error
      </button>
      <Console messages={messages} addons={[addon]} style={{ height: 260 }} />
    </div>
  );
}
