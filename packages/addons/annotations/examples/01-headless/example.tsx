import "./example.css";
import { useState, useSyncExternalStore } from "react";
import { Console } from "@moyarich/console";
import { createConsoleAnnotationsAddon } from "@moyarich/console-addon-annotations/headless";
import type { ConsoleMessageData } from "@moyarich/console-core";

const messages: ConsoleMessageData[] = [
  { id: "start", method: "log", depth: 0, data: ["Build started"] },
  { id: "warning", method: "warn", depth: 0, data: ["Retry needed"] },
];

export default function Example() {
  const [addon] = useState(() =>
    createConsoleAnnotationsAddon({
      renderDecoration: (controller, { message }) => (
        <span>
          {message.id && controller.hasAnnotation(message.id, "review")
            ? "Review"
            : "Bookmarked"}
        </span>
      ),
    }),
  );
  const { controller } = addon;
  const annotations = useSyncExternalStore(
    controller.subscribe,
    () => controller.getAnnotations("warning"),
    () => controller.getAnnotations("warning"),
  );
  const marked = annotations.some((annotation) => annotation.id === "review");
  return (
    <div className="mr-example">
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          alignItems: "center",
        }}
      >
        <button className="mr-example-control"
          aria-pressed={marked}
          onClick={() =>
            controller.toggleAnnotation("warning", {
              id: "review",
              label: "Review",
            })
          }
        >
          {marked ? "Remove review flag" : "Flag warning for review"}
        </button>
        <button className="mr-example-control" onClick={() => controller.clear()}>Clear annotations</button>
        <span className="mr-example-status" role="status">{annotations.length} annotations on warning</span>
      </div>
      <Console messages={messages} addons={[addon]} />
    </div>
  );
}
