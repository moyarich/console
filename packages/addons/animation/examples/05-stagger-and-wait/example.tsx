import { Console } from "@moyarich/console";
import type { ConsoleMessageData } from "@moyarich/console-core";
import { createConsoleAnimationAddon } from "@moyarich/console-addon-animation/react";

const animation = createConsoleAnimationAddon({
  effect: "typewriter",
  sequence: true,
  duration: 1.6,
  stagger: 0.24,
  wait: 0.5,
});

const messages: ConsoleMessageData[] = [
  {
    id: "05-stagger-and-wait-1",
    method: "log",
    depth: 0,
    data: ["Starting task"],
  },
  {
    id: "05-stagger-and-wait-2",
    method: "info",
    depth: 0,
    data: ["See https://example.com"],
  },
  {
    id: "05-stagger-and-wait-3",
    method: "log",
    depth: 0,
    data: [{ status: "ready", steps: 3 }],
  },
  {
    id: "05-stagger-and-wait-4",
    method: "warn",
    depth: 0,
    data: ["Finished with one warning"],
  },
];

export default function Example() {
  return <Console messages={messages} addons={[animation]} />;
}
