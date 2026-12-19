import { describe, expect, it } from "vitest";
import * as ReactConsole from "@moyarich/console";
import * as ConsoleCore from "@moyarich/console-core";
import * as consoleUtils from "../packages/console/src/utils/console";

describe("Console package boundary", () => {
  it.each([
    "captureConsole",
    "createConsoleProxy",
    "createConsoleEventEmitter",
    "CONSOLE_TRANSPORT_TYPE",
    "CONSOLE_TRANSPORT_VERSION",
    "DEFAULT_CONSOLE_CHANNEL",
    "isConsoleEnvelope",
    "listenForConsolePostMessages",
    "listenForConsoleWebSocket",
    "CONSOLE_METHODS",
    "createConsoleDataController",
    "formatConsoleObjectForCopy",
    "normalizeConsoleValue",
    "writeClipboardText",
    "consoleCapabilities",
    "consoleExtensionPoints",
    "consoleServices",
  ])("exports %s only from Core", (name) => {
    expect(ConsoleCore).toHaveProperty(name);
    expect(ReactConsole).not.toHaveProperty(name);
    expect(consoleUtils).not.toHaveProperty(name);
  });
});
