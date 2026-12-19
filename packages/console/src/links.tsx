import {
  Fragment,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { ConsoleTextHighlightContext } from "./textHighlights";
import type {
  ConsoleLink as CoreConsoleLink,
  ConsoleLinkActionContext as CoreConsoleLinkActionContext,
  ConsoleLinkProvider as CoreConsoleLinkProvider,
  ConsoleLinkProviderContext as CoreConsoleLinkProviderContext,
} from "@moyarich/console-core";

/** Metadata describing an interactive range inside rendered console text. */
export type ConsoleLink = CoreConsoleLink;

/** Context supplied to custom link providers. */
export type ConsoleLinkProviderContext = CoreConsoleLinkProviderContext;

/** Context supplied when a host-defined link action runs. */
export type ConsoleLinkActionContext = CoreConsoleLinkActionContext;

/** Ordered provider that can discover application-specific links in text. */
export type ConsoleLinkProvider = CoreConsoleLinkProvider;

type ConsoleLinkProviderBaseContext = Omit<ConsoleLinkProviderContext, "text">;

interface ResolvedConsoleLink extends ConsoleLink {
  providerId?: string;
}

function isSafeWebUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

/** Returns whether a provider target is safe to place in an href attribute. */
export function isSafeConsoleLinkTarget(target: string): boolean {
  if (
    (target.startsWith("/") && !target.startsWith("//")) ||
    target.startsWith("./") ||
    target.startsWith("../") ||
    target.startsWith("#")
  ) {
    return true;
  }

  return isSafeWebUrl(target);
}

function normalizeLink(
  link: ConsoleLink,
  sourceText: string,
  providerId?: string,
): ResolvedConsoleLink | undefined {
  if (
    !Number.isInteger(link.start) ||
    !Number.isInteger(link.end) ||
    link.start < 0 ||
    link.end <= link.start ||
    link.end > sourceText.length
  ) {
    return undefined;
  }

  const rangeText = sourceText.slice(link.start, link.end);

  if (!rangeText || link.text !== rangeText) {
    return undefined;
  }

  const target =
    link.target && isSafeConsoleLinkTarget(link.target)
      ? link.target
      : undefined;

  if (!target && !link.action) {
    return undefined;
  }

  return {
    ...link,
    target,
    ...(providerId ? { providerId } : {}),
  };
}

/**
 * Resolves explicit links and registered providers in declaration order.
 * Earlier links win when ranges overlap.
 */
export function resolveConsoleLinks(
  text: string,
  context: ConsoleLinkProviderBaseContext,
  options: {
    /** @deprecated Automatic detection belongs to the links addon; this option is ignored. */
    detectLinks?: boolean;
    providers?: readonly ConsoleLinkProvider[];
    links?: readonly ConsoleLink[];
  } = {},
): ResolvedConsoleLink[] {
  const candidates: ResolvedConsoleLink[] = [];
  const { providers, links } = options;

  const append = (
    sourceLinks: readonly ConsoleLink[] | undefined,
    providerId?: string,
  ) => {
    for (const link of sourceLinks ?? []) {
      const normalized = normalizeLink(link, text, providerId);

      if (normalized) {
        candidates.push(normalized);
      }
    }
  };

  append(links);

  const providerContext: ConsoleLinkProviderContext = {
    ...context,
    text,
  };

  for (const provider of providers ?? []) {
    try {
      append(provider.provideLinks(providerContext) ?? undefined, provider.id);
    } catch {
      // A custom provider must not prevent the original text from rendering.
    }
  }

  const resolved: ResolvedConsoleLink[] = [];
  const sorted = candidates
    .map((link, order) => ({ link, order }))
    .sort(
      (left, right) =>
        left.link.start - right.link.start ||
        left.order - right.order ||
        right.link.end - left.link.end,
    );

  for (const { link } of sorted) {
    if (
      resolved.some(
        (existing) => link.start < existing.end && link.end > existing.start,
      )
    ) {
      continue;
    }

    resolved.push(link);
  }

  return resolved;
}

export interface ConsoleLinkedTextProps {
  text: string;
  context: ConsoleLinkProviderBaseContext;
  /** @deprecated Automatic detection belongs to the links addon; this option is ignored. */
  detectLinks?: boolean;
  providers?: readonly ConsoleLinkProvider[];
  links?: readonly ConsoleLink[];
  renderText?: (
    text: string,
    key: string,
    start: number,
    end: number,
  ) => ReactNode;
}

const noopSubscribe = () => () => {};
const emptyHighlightSnapshot = () => null;

function isExternalWebTarget(target: string): boolean {
  return /^https?:\/\//i.test(target);
}

/** Renders text with discovered link ranges while preserving text selection. */
export function ConsoleLinkedText({
  text,
  context,
  providers,
  links,
  renderText = (value) => value,
}: ConsoleLinkedTextProps) {
  const highlightProvider = useContext(ConsoleTextHighlightContext);
  // Subscribe only to this Console's provider, without mutating React-owned DOM.
  useSyncExternalStore(
    highlightProvider?.subscribe ?? noopSubscribe,
    highlightProvider?.getSnapshot ?? emptyHighlightSnapshot,
    highlightProvider?.getSnapshot ?? emptyHighlightSnapshot,
  );
  const ranges = highlightProvider?.getRanges(text, { ...context, text }) ?? [];
  const validRanges = ranges
    .filter(
      (range) =>
        Number.isInteger(range.start) &&
        Number.isInteger(range.end) &&
        range.start >= 0 &&
        range.end > range.start &&
        range.end <= text.length,
    )
    .sort((a, b) => a.start - b.start || a.end - b.end);
  const highlightText = (
    value: string,
    key: string,
    start: number,
    end: number,
  ): ReactNode => {
    const pieces: ReactNode[] = [];
    let cursor = start;
    for (const [index, range] of validRanges.entries()) {
      const rangeStart = Math.max(cursor, range.start, start);
      const rangeEnd = Math.min(end, range.end);
      if (rangeEnd <= rangeStart) continue;
      if (cursor < rangeStart) {
        pieces.push(
          <Fragment key={`${key}-plain-${index}`}>
            {renderText(
              text.slice(cursor, rangeStart),
              `${key}-plain-${index}`,
              cursor,
              rangeStart,
            )}
          </Fragment>,
        );
      }
      pieces.push(
        <mark
          key={`${key}-match-${index}`}
          className="console-search-highlight"
          data-active={range.active ? "" : undefined}
          aria-current={range.active ? "true" : undefined}
        >
          {renderText(
            text.slice(rangeStart, rangeEnd),
            `${key}-hit-${index}`,
            rangeStart,
            rangeEnd,
          )}
        </mark>,
      );
      cursor = rangeEnd;
    }
    if (cursor < end) {
      pieces.push(
        <Fragment key={`${key}-tail`}>
          {renderText(text.slice(cursor, end), `${key}-tail`, cursor, end)}
        </Fragment>,
      );
    }
    return pieces.length ? <>{pieces}</> : renderText(value, key, start, end);
  };
  const resolved = resolveConsoleLinks(text, context, {
    providers,
    links,
  });

  if (!resolved.length) {
    return <>{highlightText(text, "text", 0, text.length)}</>;
  }

  const parts: ReactNode[] = [];
  let offset = 0;

  resolved.forEach((link, index) => {
    if (offset < link.start) {
      parts.push(
        <Fragment key={`text-${index}`}>
          {highlightText(
            text.slice(offset, link.start),
            `text-${index}`,
            offset,
            link.start,
          )}
        </Fragment>,
      );
    }

    const linkContext: ConsoleLinkActionContext = {
      ...context,
      text,
      link,
      ...(link.providerId ? { providerId: link.providerId } : {}),
    };
    const content = highlightText(
      link.text,
      `link-text-${index}`,
      link.start,
      link.end,
    );

    if (link.target) {
      const external = isExternalWebTarget(link.target);

      parts.push(
        <a
          className="console-link"
          href={link.target}
          key={`link-${index}`}
          title={link.title}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          onClick={() => link.action?.(linkContext)}
        >
          {content}
        </a>,
      );
    } else if (link.action) {
      parts.push(
        <button
          type="button"
          className="console-link console-link-button"
          key={`link-${index}`}
          title={link.title}
          onClick={() => link.action?.(linkContext)}
        >
          {content}
        </button>,
      );
    }

    offset = link.end;
  });

  if (offset < text.length) {
    parts.push(
      <Fragment key="text-end">
        {highlightText(text.slice(offset), "text-end", offset, text.length)}
      </Fragment>,
    );
  }

  return <>{parts}</>;
}
