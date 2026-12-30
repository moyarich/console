import { ConsoleAnnotationBadge, type ConsoleAnnotationBadgeOptions } from "./components/ConsoleAnnotationBadge/ConsoleAnnotationBadge";
import {
  createConsoleAnnotationsAddon as createHeadlessAddon,
  type ConsoleAnnotationsHeadlessOptions,
} from "./headless";
export * from "./headless";
export { ConsoleAnnotationBadge };
export type { ConsoleAnnotationBadgeOptions };

export interface ConsoleAnnotationsAddonOptions extends ConsoleAnnotationsHeadlessOptions {
  decoration?: boolean;
  badge?: ConsoleAnnotationBadgeOptions;
}

export function createConsoleAnnotationsAddon(
  options: ConsoleAnnotationsAddonOptions = {},
) {
  return createHeadlessAddon({
    ...options,
    bookmarkAction: options.bookmarkAction !== false,
    renderDecoration:
      options.decoration === false
        ? undefined
        : (options.renderDecoration ??
          ((controller, { message }) =>
            message.id ? (
              <ConsoleAnnotationBadge
                controller={controller}
                messageId={message.id}
                locale={options.locale}
                translations={options.translations}
                {...options.badge}
              />
            ) : undefined)),
  });
}
