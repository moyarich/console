import type { AddonTranslations } from "./localization";
import { useSyncExternalStore, type CSSProperties } from "react";
import type {
  ConsoleDataService,
  ConsoleMessageData,
} from "@moyarich/console-core";
import { ConsoleFilteringControls } from "./components/ConsoleFilteringControls/ConsoleFilteringControls";
import {
  createConsoleFilteringAddon as createHeadlessAddon,
  type ConsoleFilteringHeadlessOptions,
  type ConsoleFilteringController,
} from "./headless";
export * from "./headless";
export { resolveAddonMessages as resolveConsoleFilteringMessages } from "./localization";
export type { AddonTranslations as ConsoleFilteringTranslations } from "./localization";
export { ConsoleFilteringControls };

export interface ConsoleFilteringControlsOptions {
  locale?: string;
  translations?: AddonTranslations;
  /** Explicit source choices. When omitted, sources are discovered from retained messages. */
  sources?: readonly string[];
  /** Additional class name applied to the addon-owned controls. */
  className?: string;
  /** Inline styles and theme custom-property overrides for the controls. */
  style?: CSSProperties;
  showTextFilter?: boolean;
  showMethodFilter?: boolean;
  showSourceFilter?: boolean;
  showReset?: boolean;
}

export interface ConsoleFilteringControlsProps extends ConsoleFilteringControlsOptions {
  controller: ConsoleFilteringController;
  /** Messages used to discover source choices. */
  messages?: readonly ConsoleMessageData[];
}

export interface ConsoleFilteringAddonOptions extends ConsoleFilteringHeadlessOptions {
  controls?: false | ConsoleFilteringControlsOptions;
}

interface ConsoleFilteringPanelProps {
  controller: ConsoleFilteringController;
  data?: ConsoleDataService;
  options: ConsoleFilteringControlsOptions;
}

function useConsoleDataSnapshot(data: ConsoleDataService | undefined) {
  return useSyncExternalStore(
    (listener) => {
      if (!data) return () => undefined;
      const subscription = data.subscribe(listener);
      return () => subscription.dispose();
    },
    () => data?.getSnapshot(),
    () => data?.getSnapshot(),
  );
}

function ConsoleFilteringPanel({
  controller,
  data,
  options,
}: ConsoleFilteringPanelProps) {
  const snapshot = useConsoleDataSnapshot(data);
  const messages = snapshot?.mode === "console" ? snapshot.all : undefined;

  return (
    <ConsoleFilteringControls
      controller={controller}
      messages={messages}
      {...options}
    />
  );
}

export function createConsoleFilteringAddon(
  options: ConsoleFilteringAddonOptions = {},
) {
  const { controls, ...headless } = options;
  return createHeadlessAddon({
    ...headless,
    renderControls:
      controls === false
        ? undefined
        : (headless.renderControls ??
          ((controller, _context, data) => (
            <ConsoleFilteringPanel
              controller={controller}
              data={data}
              options={controls ?? {}}
            />
          ))),
  });
}
