import "./example.css";
import { useMemo, useState } from "react";
import { Console } from "@moyarich/console";
import {
  createConsoleMarkdownAddon,
  hasMarkdown,
} from "@moyarich/console-addon-markdown/headless";
import type { ConsoleMessageData } from "@moyarich/console-core";

export default function Example() {
  const [text, setText] = useState("## Build summary\n\n- Ready");
  const addon = useMemo(
    () =>
      createConsoleMarkdownAddon({
        render: (markdown) => (
          <div className="mr-example-markdown">
            <strong>Markdown source</strong>
            <pre style={{ whiteSpace: "pre-wrap" }}>{markdown}</pre>
          </div>
        ),
      }),
    [],
  );
  const messages: ConsoleMessageData[] = [
    { id: "input", method: "log", depth: 0, data: [text] },
  ];
  return (
    <div className="mr-example">
      <label className="mr-example-label" htmlFor="markdown-input">Message text</label>
      <textarea className="mr-example-control"
        id="markdown-input"
        rows={4}
        value={text}
        onChange={(event) => setText(event.currentTarget.value)}
      />
      <span className="mr-example-status" role="status">
        {hasMarkdown(text) ? "Markdown detected" : "Plain text"}
      </span>
      <Console messages={messages} addons={[addon]} />
    </div>
  );
}
