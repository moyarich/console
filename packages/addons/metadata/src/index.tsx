import type { ReactNode } from "react";
import {
  createConsoleMetadataAddon as createHeadlessAddon,
  type ConsoleMetadataHeadlessOptions,
  type ConsoleMetadataOptions,
} from "./headless";
import "./Metadata.css";
export * from "./headless";

export interface ConsoleMetadataAddonOptions extends ConsoleMetadataOptions {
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
        <div className="console-metadata-entry">
          <div className="console-metadata-labels">
            {source && (
              <span className="console-metadata-source">{source}</span>
            )}
            {timestamp && (
              <time className="console-metadata-timestamp">{timestamp}</time>
            )}
          </div>
          {context.renderDefault() as ReactNode}
        </div>
      )),
  });
}
