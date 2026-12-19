import type { CSSProperties } from "react";

/** Public CSS-variable keys copied from a console surface into its context-menu portal. */
export type ContextMenuThemeProperty =
  | "--mf-console-color-scheme"
  | "--mf-console-scrollbar-width"
  | "--mf-console-scrollbar-color"
  | "--mf-console-context-menu-color-scheme"
  | "--mf-console-context-menu-scrollbar-width"
  | "--mf-console-context-menu-scrollbar-color"
  | "--mf-console-context-menu-background-color"
  | "--mf-console-context-menu-border"
  | "--mf-console-context-menu-color"
  | "--mf-console-context-menu-muted-color"
  | "--mf-console-context-menu-hover-background-color"
  | "--mf-console-context-menu-hover-color"
  | "--mf-console-context-menu-icon-color"
  | "--mf-console-context-menu-danger-color"
  | "--mf-console-context-menu-border-radius"
  | "--mf-console-context-menu-box-shadow"
  | "--mf-console-context-menu-separator-background-color";

/** Inline style used to preserve console theme variables on a portaled context menu. */
export type ContextMenuThemeStyle = CSSProperties &
  Partial<Record<ContextMenuThemeProperty, string>>;
