import {
  resolveAddonMessages,
  type AddonTranslations,
} from "../../localization";
import { useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import type {
  ConsoleAnnotation,
  ConsoleAnnotationsController,
} from "../../headless";

function useAnnotations(
  controller: ConsoleAnnotationsController,
  messageId: string,
): readonly ConsoleAnnotation[] {
  return useSyncExternalStore(
    controller.subscribe,
    () => controller.getAnnotations(messageId),
    () => controller.getAnnotations(messageId),
  );
}

export interface ConsoleAnnotationBadgeOptions {
  locale?: string;
  translations?: AddonTranslations;
  className?: string;
  style?: CSSProperties;
  icon?: ReactNode;
  showCount?: boolean;
}

/** Default bookmark/annotation badge rendered through messageDecoration. */
export function ConsoleAnnotationBadge({
  controller,
  messageId,
  locale = "en",
  translations,
  className,
  style,
  icon = "★",
  showCount = true,
}: ConsoleAnnotationBadgeOptions & {
  controller: ConsoleAnnotationsController;
  messageId: string;
}) {
  const annotations = useAnnotations(controller, messageId);
  const labels = resolveAddonMessages(locale, translations);
  if (annotations.length === 0) return null;

  const label = annotations
    .map(
      (annotation) =>
        annotation.label ??
        (annotation.id === "bookmark" ? labels.bookmark : annotation.id),
    )
    .join(", ");

  return (
    <span
      aria-label={`${labels.annotations}: ${label}`}
      title={label}
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--mr-console-annotation-gap, 4px)",
        fontSize: "var(--mr-console-annotation-font-size, 12px)",
        lineHeight: "var(--mr-console-annotation-line-height, 1)",
        ...style,
      }}
    >
      <span aria-hidden="true">{icon}</span>
      {showCount && annotations.length > 1 ? (
        <span aria-hidden="true">{annotations.length}</span>
      ) : null}
    </span>
  );
}
