import type { CSSProperties, ReactNode } from "react";
import {
  resolveAddonMessages,
  type AddonTranslations,
} from "../../localization";
export interface SelectedMessageIndicatorOptions {
  locale?: string;
  translations?: AddonTranslations;
  className?: string;
  style?: CSSProperties;
  icon?: ReactNode;
}

/** Default selection indicator. No stylesheet or addon runtime required. */
export function SelectedMessageIndicator({
  locale = "en",
  translations,
  className,
  style,
  icon = "●",
}: SelectedMessageIndicatorOptions = {}) {
  const t = resolveAddonMessages(locale, translations);
  return (
    <span
      aria-label={t.selectedMessage}
      title={t.selected}
      className={className}
      style={{
        fontSize: "var(--mr-console-selection-font-size, 12px)",
        lineHeight: "var(--mr-console-selection-line-height, 1)",
        ...style,
      }}
    >
      {icon}
    </span>
  );
}
