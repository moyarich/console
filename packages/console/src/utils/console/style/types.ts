import type { CSSProperties } from "react";

/** Public CSS-variable keys copied from a console surface into its context-menu portal. */
export type ContextMenuThemeProperty =
  | "--mr-console-color-scheme"
  | "--mr-console-scrollbar-width"
  | "--mr-console-scrollbar-color"
  | "--mr-console-context-menu-color-scheme"
  | "--mr-console-context-menu-scrollbar-width"
  | "--mr-console-context-menu-scrollbar-color"
  | "--mr-console-context-menu-background-color"
  | "--mr-console-context-menu-border"
  | "--mr-console-context-menu-color"
  | "--mr-console-context-menu-muted-color"
  | "--mr-console-context-menu-hover-background-color"
  | "--mr-console-context-menu-hover-color"
  | "--mr-console-context-menu-icon-color"
  | "--mr-console-context-menu-danger-color"
  | "--mr-console-context-menu-border-radius"
  | "--mr-console-context-menu-box-shadow"
  | "--mr-console-context-menu-separator-background-color";

/** Inline style used to preserve console theme variables on a portaled context menu. */
export type ContextMenuThemeStyle = CSSProperties &
  Partial<Record<ContextMenuThemeProperty, string>>;
