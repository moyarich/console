import type { CSSProperties, ReactNode } from "react";

export interface MetadataEntryOptions {
  className?: string;
  style?: CSSProperties;
  renderSource?: (source: string) => ReactNode;
  renderTimestamp?: (timestamp: string) => ReactNode;
}

export function MetadataEntry({
  source,
  timestamp,
  children,
  className = "",
  style,
  renderSource,
  renderTimestamp,
}: MetadataEntryOptions & {
  source?: string;
  timestamp?: string;
  children: ReactNode;
}) {
  return (
    <div className={`console-metadata-entry ${className}`.trim()} style={style}>
      <div className="console-metadata-labels">
        {source && (
          renderSource ? renderSource(source) : (
            <span className="console-metadata-source">{source}</span>
          )
        )}
        {timestamp && (
          renderTimestamp ? renderTimestamp(timestamp) : (
            <time className="console-metadata-timestamp">{timestamp}</time>
          )
        )}
      </div>
      {children}
    </div>
  );
}
