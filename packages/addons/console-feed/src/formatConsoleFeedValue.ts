export function formatConsoleFeedValue(value: unknown): string {
  if (typeof value === "string") return value;
  if (value instanceof Error) return value.stack ?? value.message;
  if (typeof value === "bigint") return `${value}n`;
  if (typeof value === "undefined") return "undefined";
  if (typeof value === "symbol") return String(value);
  if (typeof value === "function") return `ƒ ${value.name || "anonymous"}()`;
  try {
    const seen = new WeakSet<object>();
    return (
      JSON.stringify(
        value,
        (_key, nested: unknown) => {
          if (typeof nested === "bigint") return `${nested}n`;
          if (typeof nested === "object" && nested !== null) {
            if (seen.has(nested)) return "[Circular]";
            seen.add(nested);
          }
          return nested;
        },
        2,
      ) ?? String(value)
    );
  } catch {
    return "[Unserializable]";
  }
}
