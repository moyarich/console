import { describe, expect, it, vi } from "vitest";
import {
  formatConsoleObjectForCopy,
  normalizeConsoleValue,
  writeClipboardText,
} from "@moyarich/console-core";

describe("Core copy helpers", () => {
  it("formats non-JSON values and circular references consistently", () => {
    const value = {
      bigint: 42n,
      missing: undefined,
      date: new Date("2026-01-01T00:00:00.000Z"),
      pattern: /example/g,
      self: {} as object,
    };
    value.self = value;

    const expected = {
      bigint: "42n",
      missing: "[undefined]",
      date: "2026-01-01T00:00:00.000Z",
      pattern: "/example/g",
      self: "[Circular]",
    };

    expect(normalizeConsoleValue(value)).toEqual(expected);
    expect(formatConsoleObjectForCopy(value)).toBe(
      JSON.stringify(expected, null, 2),
    );
  });

  it("uses the Clipboard API when available", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    try {
      await writeClipboardText("copied text");
      expect(writeText).toHaveBeenCalledExactlyOnceWith("copied text");
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("reports unavailable clipboard access outside the browser", async () => {
    vi.stubGlobal("navigator", undefined);
    vi.stubGlobal("document", undefined);
    try {
      await expect(writeClipboardText("copied text")).rejects.toThrow(
        "Clipboard access requires a browser environment.",
      );
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
