import "./example.css";
import { useState, useSyncExternalStore } from "react";
import { Console } from "@moyarich/console";
import {
  createProcessStateController,
  createProcessStateParser,
} from "@moyarich/console-addon-process-state/headless";

export default function Example() {
  const [controller] = useState(createProcessStateController);
  const [parser] = useState(() => createProcessStateParser(controller));
  const state = useSyncExternalStore(
    controller.subscribe,
    controller.getState,
    controller.getState,
  );
  const [messages, setMessages] = useState<string[]>(["Process ready.\n"]);
  function send(value: number) {
    const chunk = `\u001b]9;4;1;${value}\u0007Progress ${value}%\n`;
    const result = parser.parse({
      output: { data: chunk, metadata: {} },
      entry: chunk,
      index: messages.length,
    });
    if (result?.data) setMessages((previous) => [...previous, result.data!]);
  }
  return (
    <div className="mr-example">
      <label className="mr-example-label">
        Progress <progress className="mr-example-progress" max={100} value={state.progress?.value ?? 0} />{" "}
        {state.progress?.value ?? 0}%
      </label>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {[25, 75, 100].map((value) => (
          <button className="mr-example-control" key={value} onClick={() => send(value)}>
            {value}%
          </button>
        ))}
        <button className="mr-example-control"
          onClick={() => {
            parser.reset?.();
            setMessages(["Process reset.\n"]);
          }}
        >
          Reset
        </button>
      </div>
      <Console mode="terminal" messages={messages} />
    </div>
  );
}
