import { describe, expect, it } from "vitest";
import {
  consoleExtensionPoints,
  consoleServices,
  createConsoleAddonManager,
  type ConsoleMessageData,
} from "@moyarich/console-core";
import {
  createConsoleSearchAddon,
  consoleSearchService,
} from "../packages/addons/search/src/headless";
import {
  createConsoleFilteringAddon,
  consoleFilteringService,
} from "../packages/addons/filtering/src/headless";
import { createConsoleAnnotationsAddon } from "../packages/addons/annotations/src/headless";
import { createConsoleSelectionAddon } from "../packages/addons/selection/src/headless";
import { createConsoleProcessStateAddon } from "../packages/addons/process-state/src/headless";
import { createConsoleMetadataAddon } from "../packages/addons/metadata/src/headless";
import { createConsoleMarkdownAddon } from "../packages/addons/markdown/src/headless";

const messages: ConsoleMessageData[] = [
  { id: "a", method: "log", data: ["ready"], depth: 0 },
  { id: "b", method: "error", data: ["error"], depth: 0, source: "worker" },
];

function createManager() {
  const manager = createConsoleAddonManager();
  manager.services.provide(consoleServices.data, {
    getSnapshot: () => ({ mode: "console", all: messages, visible: messages }),
    subscribe: () => ({ dispose() {} }),
  });
  return manager;
}

describe("framework-independent addons", () => {
  it("registers controller behavior without mounting any default UI", () => {
    const manager = createManager();
    const search = createConsoleSearchAddon();
    search.controller.setQuery("ready");
    const filtering = createConsoleFilteringAddon();
    const annotations = createConsoleAnnotationsAddon();
    const selection = createConsoleSelectionAddon();
    const process = createConsoleProcessStateAddon();
    for (const addon of [search, filtering, annotations, selection, process])
      manager.load(addon);
    expect(
      manager.extensions.getAll(consoleExtensionPoints.panelElement),
    ).toEqual([]);
    expect(
      manager.extensions.getAll(consoleExtensionPoints.messageDecoration),
    ).toEqual([]);
    expect(
      manager.extensions.getAll(consoleExtensionPoints.messageAction),
    ).toEqual([]);
    expect(manager.services.get(consoleSearchService)).toBe(search.controller);
    expect(manager.services.get(consoleFilteringService)).toBe(
      filtering.controller,
    );
    expect(search.controller.getState().matches).toHaveLength(1);
    expect(search.controller.previous()?.id).toBe("a");
    expect(search.controller.next()?.id).toBe("a");
    expect(
      manager.extensions.getAll(consoleExtensionPoints.textHighlightProvider),
    ).toHaveLength(1);
    filtering.controller.setMethods(["error"]);
    const predicate = manager.extensions.getAll(
      consoleExtensionPoints.messageFilter,
    )[0]!;
    expect(
      messages.filter((message, index) =>
        predicate({ message, index, messages }),
      ),
    ).toEqual([messages[1]]);
    annotations.controller.toggleAnnotation("a");
    expect(annotations.controller.getAnnotatedMessageIds()).toEqual(["a"]);
    selection.controller.selectRange("a", "b");
    expect(selection.controller.getVisibleSelectedIds()).toEqual(["a", "b"]);
    expect(
      manager.extensions.getAll(consoleExtensionPoints.processControlParser),
    ).toHaveLength(1);
    manager.dispose();
  });

  it("supports consumer-provided renderers, placement, and scoped cleanup", () => {
    const manager = createManager();
    const search = createConsoleSearchAddon({
      controlsPlacement: "header-start",
      renderControls: (controller) => controller.getState().query,
      renderDecoration: (_controller, context) => context.message.id,
      keyboardShortcuts: false,
    });
    const handle = manager.load(search);
    search.controller.setQuery("ready");
    const panel = manager.extensions.getAll(
      consoleExtensionPoints.panelElement,
    )[0]!;
    expect(panel.placement).toBe("header-start");
    expect(
      panel.render({ mode: "console", hasMessages: true, isEmpty: false }),
    ).toBe("ready");
    const decoration = manager.extensions.getAll(
      consoleExtensionPoints.messageDecoration,
    )[0]!;
    expect(
      decoration.render({
        message: messages[0]!,
        index: 0,
        messages,
        placement: "badge",
      }),
    ).toBe("a");
    expect(
      manager.extensions.getAll(consoleExtensionPoints.keyboardShortcut),
    ).toEqual([]);
    handle.dispose();
    expect(
      manager.extensions.getAll(consoleExtensionPoints.panelElement),
    ).toEqual([]);
    expect(
      manager.extensions.getAll(consoleExtensionPoints.messageDecoration),
    ).toEqual([]);
    expect(
      manager.extensions.getAll(consoleExtensionPoints.textHighlightProvider),
    ).toEqual([]);
  });

  it("preserves shared metadata and Markdown semantics in custom renderers", () => {
    const manager = createManager();
    manager.load(
      createConsoleMetadataAddon({
        render: ({ source }, context) => [source, context.renderDefault()],
      }),
    );
    manager.load(
      createConsoleMarkdownAddon({ render: (text) => ({ markdown: text }) }),
    );
    const addon = manager.extensions.getAll(
      consoleExtensionPoints.outputEntryDecorator,
    )[0]!;
    expect(
      addon.render({
        mode: "console",
        message: messages[1]!,
        index: 1,
        renderDefault: () => "original",
      }),
    ).toEqual(["worker", "original"]);
    const renderer = manager.extensions.getAll(
      consoleExtensionPoints.valueRenderer,
    )[0]!;
    const context = {
      value: "**bold**",
      type: "string",
      depth: 0,
      renderDefault: () => "original",
    };
    expect(renderer.match?.(context)).toBe(true);
    expect(renderer.match?.({ ...context, value: "plain" })).toBe(false);
    expect(renderer.render(context)).toEqual({ markdown: "**bold**" });
    manager.dispose();
  });
});
