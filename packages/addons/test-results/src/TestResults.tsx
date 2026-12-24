import { useSyncExternalStore } from "react";
import type { TestResultsController } from "./headless";
import "./TestResults.css";

export interface TestResultsProps {
  controller: TestResultsController;
  title?: string;
  className?: string;
}

export function TestResults({
  controller,
  title = "Test results",
  className = "",
}: TestResultsProps) {
  const { results, counts } = useSyncExternalStore(
    controller.subscribe,
    controller.getState,
    controller.getState,
  );
  return (
    <section className={`console-test-results ${className}`.trim()} aria-label={title}>
      <div className="console-test-results-header">
        <strong>{title}</strong>
        <span role="status" className="console-test-results-summary">
          {counts.passed}/{counts.passed + counts.failed} passed · {counts.failed} failed
          {counts.running > 0 && ` · ${counts.running} running`}
          {counts.pending > 0 && ` · ${counts.pending} pending`}
          {counts.skipped > 0 && ` · ${counts.skipped} skipped`}
        </span>
      </div>
      {results.length === 0 && <p className="console-test-results-empty">No test results yet.</p>}
      {results.map((result) => (
        <details className="console-test-results-case" key={result.id}>
          <summary className="console-test-results-row">
            <span className={`console-test-results-status console-test-results-status-${result.status}`}>
              {result.status}
            </span>
            <span className="console-test-results-name">{result.name}</span>
            {result.durationMs !== undefined && (
              <span className="console-test-results-duration">{result.durationMs} ms</span>
            )}
          </summary>
          <div className="console-test-results-details">
            {([
              ["Input", result.input],
              ["Expected", result.expected],
              ["Actual", result.actual],
              ["Error", result.error],
            ] as const).map(([label, value]) =>
              value === undefined ? null : (
                <div className="console-test-results-field" key={label}>
                  <span className="console-test-results-label">{label}</span>
                  <pre className="console-test-results-value">{value}</pre>
                </div>
              ),
            )}
          </div>
        </details>
      ))}
    </section>
  );
}
