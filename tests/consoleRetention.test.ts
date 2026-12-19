import { describe, expect, it } from "vitest";
import {
  appendConsoleRetainedMessage,
  retainConsoleHistory,
  clearConsoleHistory,
} from "../packages/console/src/hooks/useConsoleMessages";
import type { ConsoleMessageData } from "@moyarich/console-core";

function message(id: string): ConsoleMessageData {
  return { id, method: "log", depth: 0, data: [id] };
}

describe("bounded Console history", () => {
  it("trims oversized initial history with accurate loss accounting", () => {
    const history = retainConsoleHistory(
      [message("1"), message("2"), message("3")],
      1,
    );
    expect(history.messages.map((item) => item.id)).toEqual(["3"]);
    expect(history.droppedCount).toBe(2);
  });

  it("tracks multiple dropped entries from a direct history replacement", () => {
    const history = retainConsoleHistory(
      [message("1"), message("2"), message("3"), message("4")],
      2,
      7,
    );
    expect(history.messages.map((item) => item.id)).toEqual(["3", "4"]);
    expect(history.droppedCount).toBe(9);
  });

  it("resets dropped accounting and visible history together", () => {
    const cleared = clearConsoleHistory();
    expect(cleared).toEqual({ messages: [], droppedCount: 0 });
    expect(
      appendConsoleRetainedMessage(cleared, message("fresh"), 3).droppedCount,
    ).toBe(0);
  });

  it("retains only the newest entries and tracks single and multiple trims", () => {
    let history = {
      messages: [message("1"), message("2"), message("3")],
      droppedCount: 0,
    };
    history = appendConsoleRetainedMessage(history, message("4"), 3);
    expect(history.messages.map((entry) => entry.id)).toEqual(["2", "3", "4"]);
    expect(history.droppedCount).toBe(1);
    history = appendConsoleRetainedMessage(history, message("5"), 1);
    expect(history.messages.map((entry) => entry.id)).toEqual(["5"]);
    expect(history.droppedCount).toBe(4);
  });
  it("does not count deduplicated entries as dropped", () => {
    const history = { messages: [message("same")], droppedCount: 5 };
    expect(appendConsoleRetainedMessage(history, message("same"), 1)).toBe(
      history,
    );
  });
  it("counts discarded initial entries even when retention is zero", () => {
    const history = retainConsoleHistory([message("old"), message("new")], 0);
    expect(history.messages).toEqual([]);
    expect(history.droppedCount).toBe(2);
    expect(clearConsoleHistory().droppedCount).toBe(0);
  });
  it("supports zero retention", () => {
    const next = appendConsoleRetainedMessage(
      { messages: [], droppedCount: 0 },
      message("new"),
      0,
    );
    expect(next.messages).toEqual([]);
    expect(next.droppedCount).toBe(1);
  });
});
