import type { ArgTypes } from "@storybook/react-vite";
import { Console } from "@moyarich/console";

function documentedDefault(summary: string) {
  return { defaultValue: { summary } };
}

/** Explicit fallbacks for props that docgen cannot infer from ConsoleProps. */
export const consoleArgTypes = {
  title: {
    control: "text",
    table: { category: "Presentation", ...documentedDefault('"Console"') },
  },
  subtitle: { control: "text", table: { category: "Presentation" } },
  emptyMessage: { control: "text", table: { category: "Presentation" } },
  outputLabel: { control: "text", table: { category: "Accessibility" } },
  className: {
    control: "text",
    table: { category: "Presentation", ...documentedDefault('""') },
  },
  locale: {
    control: "text",
    table: { category: "Localization", ...documentedDefault('"en"') },
  },
  dir: {
    control: "select",
    options: ["auto", "ltr", "rtl"],
    table: { category: "Localization", ...documentedDefault('"auto"') },
  },
  autoScroll: {
    control: "boolean",
    table: { category: "Behavior", ...documentedDefault("true") },
  },
  header: {
    control: false,
    table: { category: "Presentation", ...documentedDefault("Default header") },
  },
  showClearButton: {
    control: "boolean",
    table: { category: "Presentation", ...documentedDefault("true") },
  },
  virtualize: {
    control: "boolean",
    table: { category: "Behavior", ...documentedDefault("false") },
  },
  outputOverflow: {
    control: "select",
    options: ["wrap", "scroll"],
    table: { category: "Behavior", ...documentedDefault('"wrap"') },
  },
  announcementMode: {
    control: "select",
    options: ["off", "polite", "assertive"],
    table: { category: "Accessibility", ...documentedDefault('"off"') },
  },
  messages: { control: "object", table: { category: "Data" } },
  style: { control: "object", table: { category: "Presentation" } },
  translations: { control: "object", table: { category: "Localization" } },
  disabledAddonIds: { control: "object", table: { category: "Addons" } },
  mode: { control: false, table: documentedDefault('"console"') },
  parseStructuredOutput: {
    control: "boolean",
    if: { arg: "mode", eq: "terminal" },
    table: { category: "Data", ...documentedDefault("false") },
  },
  valueDisplay: {
    control: "select",
    options: ["structured", "string"],
    if: { arg: "mode", neq: "terminal" },
    table: { category: "Data", ...documentedDefault('"structured"') },
  },
  error: {
    control: "text",
    if: { arg: "mode", neq: "terminal" },
    table: { category: "Data" },
  },
  output: { control: false },
  detectLinks: { control: false },
  addons: { control: false },
  actions: { control: false },
  panelActions: { control: false },
  contextMenuActions: { control: false },
  messageActions: { control: false },
  valueRenderers: { control: false },
  outputRenderers: { control: false },
  messageRenderers: { control: false },
  linkProviders: { control: false },
  processControlParsers: { control: false },
  processors: { control: false },
  structuredOutputParsers: { control: false },
  filter: { control: false },
  ref: { control: false },
  onClear: { control: false },
  onMount: { control: false },
  onModeChange: { control: false },
  onAddonsReady: { control: false },
  onAddonError: { control: false },
  onReady: { control: false },
  onError: { control: false },
  onMessagesChange: { control: false },
  onOutputChange: { control: false },
} satisfies ArgTypes;

/** Preserve story-specific overrides and docgen descriptions. */
export function enhanceConsoleArgTypes(context: {
  component?: unknown;
  argTypes: ArgTypes;
}): ArgTypes {
  if (context.component !== Console) return context.argTypes;
  const argTypes: ArgTypes = { ...context.argTypes };
  for (const [name, config] of Object.entries(consoleArgTypes)) {
    const existing = argTypes[name];
    argTypes[name] = {
      ...existing,
      ...config,
      table: { ...existing?.table, ...("table" in config ? config.table : {}) },
      ...(existing?.control === false ? { control: false } : {}),
    };
  }
  return argTypes;
}
