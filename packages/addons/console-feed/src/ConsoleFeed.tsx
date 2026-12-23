import { resolveAddonMessages, type AddonTranslations } from "./localization";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import type { ConsoleMessageData } from "@moyarich/console-core";
import { formatConsoleFeedValue } from "./formatConsoleFeedValue";

export interface ConsoleFeedEntryContext {
  readonly message: ConsoleMessageData;
  readonly index: number;
  readonly severity: "error" | "warn" | "info" | "log";
}

export interface ConsoleFeedOptions {
  locale?: string;
  translations?: AddonTranslations;
  className?: string;
  style?: CSSProperties;
  renderSeverity?: (context: ConsoleFeedEntryContext) => ReactNode;
  renderValue?: (context: ConsoleFeedEntryContext & {
    readonly value: unknown;
    readonly valueIndex: number;
  }) => ReactNode;
  renderEntry?: (context: ConsoleFeedEntryContext & {
    readonly renderDefault: () => ReactNode;
  }) => ReactNode;
}

/** Accessible, lightweight feed presentation for retained console messages. */
export function ConsoleFeed({
  messages,
  locale = "en",
  translations,
  className = "",
  style,
  renderSeverity,
  renderValue,
  renderEntry,
}: ConsoleFeedOptions & {
  messages: readonly ConsoleMessageData[];
}) {
  const labels = resolveAddonMessages(locale, translations);
  return (
    <div
      className={`console-feed ${className}`.trim()}
      aria-label={labels.feed}
      style={style}
    >
      {messages.map((message, index) => {
        const severity =
          message.method === "error" ||
          message.method === "warn" ||
          message.method === "info"
            ? message.method
            : "log";
        const context: ConsoleFeedEntryContext = { message, index, severity };
        const renderDefault = () => (
          <article
            className={`console-feed-entry console-feed-entry--${severity}`}
            data-severity={severity}
            style={{
              marginInlineStart: `calc(${Math.max(0, message.depth)} * var(--mr-console-feed-indent, 12px))`,
            }}
          >
            <span className="console-feed-kind">
              {renderSeverity ? renderSeverity(context) : severity}
            </span>
            <div className="console-feed-body">
              {message.data.map((value, valueIndex) => (
                <Fragment key={valueIndex}>
                  {valueIndex > 0 ? " " : null}
                  {renderValue ? (
                    renderValue({ ...context, value, valueIndex })
                  ) : (
                    <pre className="console-feed-value">
                      {formatConsoleFeedValue(value)}
                    </pre>
                  )}
                </Fragment>
              ))}
            </div>
          </article>
        );
        return (
          <Fragment key={message.id ?? index}>
            {renderEntry ? renderEntry({ ...context, renderDefault }) : renderDefault()}
          </Fragment>
        );
      })}
    </div>
  );
}
