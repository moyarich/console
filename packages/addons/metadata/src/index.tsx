import type { ReactNode } from "react";
import { MetadataEntry, type MetadataEntryOptions } from "./MetadataEntry";
export { MetadataEntry };
export type { MetadataEntryOptions };
import {
  createConsoleMetadataAddon as createHeadlessAddon,
  type ConsoleMetadataHeadlessOptions,
  type ConsoleMetadataOptions,
} from "./headless";
import "./Metadata.css";
export * from "./headless";

export interface ConsoleMetadataAddonOptions extends ConsoleMetadataOptions, MetadataEntryOptions {
  render?: ConsoleMetadataHeadlessOptions["render"];
}

export function createConsoleMetadataAddon(
  options: ConsoleMetadataAddonOptions = {},
) {
  return createHeadlessAddon({
    ...options,
    render:
      options.render ??
      (({ source, timestamp }, context) => (
        <MetadataEntry
          source={source}
          timestamp={timestamp}
          className={options.className}
          style={options.style}
          renderSource={options.renderSource}
          renderTimestamp={options.renderTimestamp}
        >
          {context.renderDefault() as ReactNode}
        </MetadataEntry>
      )),
  });
}
