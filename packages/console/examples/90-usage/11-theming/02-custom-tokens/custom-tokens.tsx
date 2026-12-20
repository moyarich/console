import type { CSSProperties } from "react";
import { Console } from "@moyarich/console";
import type { ConsoleMessageData } from "@moyarich/console-core";
import "@moyarich/console/styles.css";

type ConsoleThemeStyle = CSSProperties &
  Partial<Record<`--mr-console-${string}`, string>>;

const messages: ConsoleMessageData[] = [
  {
    id: "preferences",
    method: "log",
    data: ["Preferences loaded", { locale: "en-US" }],
    depth: 0,
  },
  {
    id: "request-error",
    method: "error",
    data: ["Request failed", { status: 503 }],
    depth: 0,
  },
];

const theme: ConsoleThemeStyle = {
  "--mr-console-panel-background-color": "#ffffff",
  "--mr-console-panel-color": "#172033",
  "--mr-console-panel-border": "1px solid #d8dee8",
  "--mr-console-background-color": "#f8fafc",
  "--mr-console-color": "#172033",
  "--mr-console-string-color": "#b42318",
  "--mr-console-number-color": "#175cd3",
  "--mr-console-error-background-color": "#fef3f2",
  "--mr-console-error-color": "#912018",
};

export default function CustomTokensExample() {
  return (
    <div style={theme}>
      <Console
        messages={messages}
        title="Custom theme tokens"
        subtitle="Override only the CSS variables your host needs."
      />
    </div>
  );
}
