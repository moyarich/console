import "./example.css";
import { useState, useSyncExternalStore } from "react";
import {
  AnimationSequence,
  getConsoleAnimationDelay,
} from "@moyarich/console-addon-animation/headless";

const entries = ["Build started", "Compilation complete", "Ready"];

export default function Example() {
  const [sequence, setSequence] = useState(() => new AnimationSequence());
  const next = useSyncExternalStore(
    sequence.subscribe,
    sequence.snapshot,
    sequence.snapshot,
  );
  const [wait, setWait] = useState(0.2);
  const [stagger, setStagger] = useState(0.3);
  return (
    <div className="mr-example">
      <label className="mr-example-label">
        Initial wait ({wait.toFixed(1)}s){" "}
        <input className="mr-example-control mr-example-range"
          type="range"
          min={0}
          max={1}
          step={0.1}
          value={wait}
          onChange={(event) => setWait(Number(event.currentTarget.value))}
        />
      </label>
      <label className="mr-example-label">
        Stagger ({stagger.toFixed(1)}s){" "}
        <input className="mr-example-control mr-example-range"
          type="range"
          min={0}
          max={1}
          step={0.1}
          value={stagger}
          onChange={(event) => setStagger(Number(event.currentTarget.value))}
        />
      </label>
      <ol className="mr-example-list">
        {entries.map((entry, index) => (
          <li key={entry}>
            {entry} —{" "}
            {getConsoleAnimationDelay(index, { wait, stagger }).toFixed(1)}s
            delay
            {" · "}
            {index < next ? "Completed" : index === next ? "Ready" : "Waiting"}
          </li>
        ))}
      </ol>
      <div style={{ display: "flex", gap: 8 }}>
        <button className="mr-example-control"
          disabled={next >= entries.length}
          onClick={() => sequence.complete(next)}
        >
          Complete next entry
        </button>
        <button className="mr-example-control" onClick={() => setSequence(new AnimationSequence())}>
          Reset sequence
        </button>
      </div>
    </div>
  );
}
