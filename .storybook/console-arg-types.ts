import type { ArgTypes } from "@storybook/react-vite";
import { Console } from "@moyarich/console";

/** Explicit controls for the serializable Console props, including union members
 * that react-docgen-typescript cannot reliably infer from ConsoleProps. */
export const consoleArgTypes = {
  title: { control: "text" },
  subtitle: { control: "text" },
  emptyMessage: { control: "text" },
  outputLabel: { control: "text" },
  className: { control: "text" },
  locale: { control: "text", table: { defaultValue: { summary: '"en"' } } },
  dir: {
    control: "select",
    options: ["auto", "ltr", "rtl"],
    table: { defaultValue: { summary: '"auto"' } },
  },
  autoScroll: { control: "boolean", table: { defaultValue: { summary: "true" } } },
  showHeader: { control: "boolean", table: { defaultValue: { summary: "true" } } },
  showClearButton: { control: "boolean" },
  virtualize: { control: "boolean" },
  outputOverflow: {
    control: "select",
    options: ["wrap", "scroll"],
    table: { defaultValue: { summary: '"wrap"' } },
  },
  announcementMode: {
    control: "select",
    options: ["off", "polite", "assertive"],
  },
  messages: { control: "object" },
  style: { control: "object" },
  translations: { control: "object" },
  disabledAddonIds: { control: "object" },
  mode: { control: false },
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
} satisfies ArgTypes;

/** Only augment stories that render Console through their component metadata. */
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
