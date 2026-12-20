import Anser from "anser";
import type {
  ConsoleOutputStream,
  ConsoleProcessOutputMetadata,
  ConsoleStdoutEntry,
  ConsoleProcessOutput,
  ConsoleProcessControlEvent,
  ConsoleProcessControlOutput,
  ConsoleProcessControlParserContext,
  ConsoleProcessControlParser,
  ConsoleProcessOutputProcessorContext,
  ConsoleProcessOutputProcessorResult,
  ConsoleProcessOutputProcessor,
  ConsoleResolvedProcessOutputEntry,
} from "@moyarich/console-core";

export type {
  ConsoleOutputStream,
  ConsoleProcessOutputMetadata,
  ConsoleStdoutEntry,
  ConsoleProcessOutput,
  ConsoleProcessControlEvent,
  ConsoleProcessControlOutput,
  ConsoleProcessControlParserContext,
  ConsoleProcessControlParserResult,
  ConsoleProcessControlParser,
  ConsoleProcessOutputProcessorContext,
  ConsoleProcessOutputProcessorResult,
  ConsoleProcessOutputProcessor,
  ConsoleResolvedProcessOutputEntry,
} from "@moyarich/console-core";

const EMPTY_METADATA: ConsoleProcessOutputMetadata = Object.freeze({});

function freezeMetadata(
  metadata: Readonly<Record<string, unknown>>,
): ConsoleProcessOutputMetadata {
  return Object.freeze({ ...metadata });
}

function hasStructuredValue(
  result: ConsoleProcessOutputProcessorResult,
): boolean {
  return Object.prototype.hasOwnProperty.call(result, "structuredValue");
}

interface MutableConsoleOutputLine {
  data: string;
  id?: string;
  stream?: ConsoleOutputStream;
  metadata?: ConsoleProcessOutputMetadata;
}

const ANSI_ESCAPE = String.fromCharCode(27);
const ANSI_CLEAR_LINE_PATTERN = new RegExp(`^${ANSI_ESCAPE}\\[[012]?K`);

function createOutputLine(
  source: ConsoleStdoutEntry,
  data = "",
): MutableConsoleOutputLine {
  return {
    data,
    ...(source.id !== undefined ? { id: source.id } : {}),
    ...(source.stream !== undefined ? { stream: source.stream } : {}),
    ...(source.metadata !== undefined
      ? { metadata: { ...source.metadata } }
      : {}),
  };
}

function mergeOutputLineMetadata(
  line: MutableConsoleOutputLine,
  source: ConsoleStdoutEntry,
) {
  if (line.id === undefined && source.id !== undefined) {
    line.id = source.id;
  }

  if (line.stream === undefined && source.stream !== undefined) {
    line.stream = source.stream;
  }

  if (source.metadata) {
    line.metadata = {
      ...(line.metadata ?? {}),
      ...source.metadata,
    };
  }
}

/**
 * Converts raw stdout/stderr chunks into stable logical lines.
 *
 * Newlines commit the current line. A standalone carriage return keeps the
 * current line visible until more output arrives, then the next content
 * replaces that line. CRLF is treated as a normal newline. ANSI clear-line
 * sequences clear the current logical line without introducing cursor/buffer
 * emulation.
 */
export function normalizeConsoleProcessOutputEntries(
  entries: readonly (ConsoleStdoutEntry | string)[],
): ConsoleStdoutEntry[] {
  const normalized: ConsoleStdoutEntry[] = [];
  const idCounts = new Map<string, number>();
  let current: MutableConsoleOutputLine | undefined;
  let pendingCarriageReturn = false;

  const commitCurrent = () => {
    if (!current) {
      return;
    }

    const next: ConsoleStdoutEntry = {
      data: current.data,
      ...(current.stream !== undefined ? { stream: current.stream } : {}),
      ...(current.metadata !== undefined
        ? { metadata: Object.freeze({ ...current.metadata }) }
        : {}),
    };

    if (current.id !== undefined) {
      const count = idCounts.get(current.id) ?? 0;
      next.id = count === 0 ? current.id : `${current.id}:${count}`;
      idCounts.set(current.id, count + 1);
    }

    normalized.push(next);
    current = undefined;
  };

  for (const entry of entries) {
    const source: ConsoleStdoutEntry =
      typeof entry === "string" ? { data: entry } : entry;
    const startsWithLineControl =
      source.data.charCodeAt(0) === 13 ||
      source.data.charCodeAt(0) === 10 ||
      ANSI_CLEAR_LINE_PATTERN.test(source.data);
    const streamChanged =
      current?.stream !== undefined &&
      source.stream !== undefined &&
      current.stream !== source.stream;

    if (
      current &&
      (streamChanged || (!pendingCarriageReturn && !startsWithLineControl))
    ) {
      commitCurrent();
      pendingCarriageReturn = false;
    }

    if (current) {
      mergeOutputLineMetadata(current, source);
    }

    if (source.data.length === 0) {
      commitCurrent();
      pendingCarriageReturn = false;
      current = createOutputLine(source);
      commitCurrent();
      continue;
    }

    let offset = 0;

    while (offset < source.data.length) {
      const remaining = source.data.slice(offset);
      const clearLineMatch = remaining.match(ANSI_CLEAR_LINE_PATTERN);

      if (clearLineMatch) {
        current = createOutputLine(source, clearLineMatch[0]);
        pendingCarriageReturn = false;
        offset += clearLineMatch[0].length;
        continue;
      }

      const character = source.data[offset];

      if (pendingCarriageReturn) {
        if (character === "\n") {
          current ??= createOutputLine(source);
          commitCurrent();
          pendingCarriageReturn = false;
          offset += 1;
          continue;
        }

        const clearLinePrefix =
          current && ANSI_CLEAR_LINE_PATTERN.test(current.data)
            ? current.data
            : "";
        current = createOutputLine(source, clearLinePrefix);
        pendingCarriageReturn = false;
      }

      if (character === "\r") {
        current ??= createOutputLine(source);
        pendingCarriageReturn = true;
        offset += 1;
        continue;
      }

      if (character === "\n") {
        current ??= createOutputLine(source);
        commitCurrent();
        offset += 1;
        continue;
      }

      current ??= createOutputLine(source);
      current.data += character;
      offset += 1;
    }
  }

  commitCurrent();
  return normalized;
}

/**
 * Applies process-output processors in declaration order.
 *
 * Link ranges produced before a later text transform are discarded because
 * their offsets no longer describe the transformed output. A processor that
 * changes data can return replacement links for the new text in the same patch.
 */
export function processConsoleOutputEntry(
  entry: ConsoleStdoutEntry | string,
  index: number,
  processors: readonly ConsoleProcessOutputProcessor[] = [],
): ConsoleProcessOutput {
  const source = typeof entry === "string" ? undefined : entry;
  let output: ConsoleProcessOutput = Object.freeze({
    data: typeof entry === "string" ? entry : entry.data,
    metadata: source?.metadata
      ? freezeMetadata(source.metadata)
      : EMPTY_METADATA,
  });

  for (const processor of processors) {
    const context: ConsoleProcessOutputProcessorContext = Object.freeze({
      output,
      entry,
      index,
      text: Anser.ansiToText(output.data),
      id: source?.id,
      stream: source?.stream,
    });

    try {
      const result = processor.process(context);

      if (!result) {
        continue;
      }

      const data = result.data ?? output.data;
      const dataChanged =
        result.data !== undefined && result.data !== output.data;
      const links = result.links
        ? dataChanged
          ? result.links
          : [...(output.links ?? []), ...result.links]
        : dataChanged
          ? undefined
          : output.links;

      output = Object.freeze({
        data,
        ...(hasStructuredValue(result)
          ? { structuredValue: result.structuredValue }
          : output.structuredValue !== undefined
            ? { structuredValue: output.structuredValue }
            : {}),
        ...(links?.length ? { links: Object.freeze([...links]) } : {}),
        metadata: freezeMetadata({
          ...output.metadata,
          ...(result.metadata ?? {}),
        }),
      });
    } catch {
      // A plugin must not corrupt prior output or prevent later processors.
    }
  }

  return output;
}

/** Raw process-control resolution before line-oriented normalization. */
export interface ConsoleResolvedProcessControls {
  readonly entries: readonly ConsoleStdoutEntry[];
  readonly events: readonly ConsoleProcessControlEvent[];
}

/**
 * Runs raw process-control parsers in declaration order before line
 * normalization. Parser failures are isolated and prior transformations remain.
 */
export function resolveConsoleProcessControls(
  entries: readonly (ConsoleStdoutEntry | string)[],
  parsers: readonly ConsoleProcessControlParser[] = [],
): ConsoleResolvedProcessControls {
  if (!parsers.length) {
    return {
      entries: entries.map((entry) =>
        typeof entry === "string" ? { data: entry } : entry,
      ),
      events: [],
    };
  }

  for (const parser of parsers) {
    try {
      parser.reset?.();
    } catch {
      // Parser reset failures must not prevent output rendering.
    }
  }

  const printableEntries: ConsoleStdoutEntry[] = [];
  const events: ConsoleProcessControlEvent[] = [];

  entries.forEach((entry, index) => {
    const source: ConsoleStdoutEntry =
      typeof entry === "string" ? { data: entry } : entry;
    let output: ConsoleProcessControlOutput = Object.freeze({
      data: source.data,
      metadata: source.metadata
        ? freezeMetadata(source.metadata)
        : EMPTY_METADATA,
    });
    let omit = false;

    for (const parser of parsers) {
      try {
        const context: ConsoleProcessControlParserContext = Object.freeze({
          output,
          entry,
          index,
          ...(source.id !== undefined ? { id: source.id } : {}),
          ...(source.stream !== undefined ? { stream: source.stream } : {}),
        });
        const result = parser.parse(context);
        if (!result) continue;

        if (result.events?.length) {
          events.push(...result.events);
        }

        output = Object.freeze({
          data: result.data ?? output.data,
          metadata: freezeMetadata({
            ...output.metadata,
            ...(result.metadata ?? {}),
          }),
        });

        if (result.omit) {
          omit = true;
          break;
        }
      } catch {
        // A process-control parser must not block later parsers or rendering.
      }
    }

    if (omit) return;

    printableEntries.push({
      data: output.data,
      ...(source.id !== undefined ? { id: source.id } : {}),
      ...(source.stream !== undefined ? { stream: source.stream } : {}),
      ...(Object.keys(output.metadata).length
        ? { metadata: output.metadata }
        : {}),
    });
  });

  return {
    entries: printableEntries,
    events: Object.freeze([...events]),
  };
}

/**
 * Resolves process output once for consumers that need the same logical view
 * used by rendering and addon data services.
 */
export interface ConsoleResolvedProcessOutput {
  readonly entries: readonly ConsoleResolvedProcessOutputEntry[];
  readonly controlEvents: readonly ConsoleProcessControlEvent[];
}

/** Resolves raw controls, logical lines, and output processors in order. */
export function resolveConsoleProcessOutput(
  entries: readonly (ConsoleStdoutEntry | string)[],
  processors: readonly ConsoleProcessOutputProcessor[] = [],
  controlParsers: readonly ConsoleProcessControlParser[] = [],
): ConsoleResolvedProcessOutput {
  const controls = resolveConsoleProcessControls(entries, controlParsers);
  const resolvedEntries = normalizeConsoleProcessOutputEntries(
    controls.entries,
  ).map((entry, index) => ({
    entry,
    output: processConsoleOutputEntry(entry, index, processors),
  }));

  return {
    entries: resolvedEntries,
    controlEvents: controls.events,
  };
}

export function resolveConsoleProcessOutputEntries(
  entries: readonly (ConsoleStdoutEntry | string)[],
  processors: readonly ConsoleProcessOutputProcessor[] = [],
  controlParsers: readonly ConsoleProcessControlParser[] = [],
): ConsoleResolvedProcessOutputEntry[] {
  return [
    ...resolveConsoleProcessOutput(entries, processors, controlParsers).entries,
  ];
}
