import { Console } from "@moyarich/console";
import type { ConsoleMessageData } from "@moyarich/console-core";
import { createConsoleAnimationAddon } from "@moyarich/console-addon-animation/react";
const animation = createConsoleAnimationAddon({
  effect: "fade-slide",
  stagger: 0.08,
});
const messages: ConsoleMessageData[] = [
  { id: "a", method: "log" as const, depth: 0, data: ["First output"] },
  { id: "b", method: "log" as const, depth: 0, data: [{ interactive: true }] },
];
export default function Example() {
  return <Console messages={messages} addons={[animation]} />;
}
