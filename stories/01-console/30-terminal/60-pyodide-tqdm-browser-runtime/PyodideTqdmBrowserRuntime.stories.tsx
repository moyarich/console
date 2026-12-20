import type { ConsoleTerminalModeProps } from "@moyarich/console";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useRef, useState } from "react";
import { Console } from "@moyarich/console";
import type { ConsoleStdoutEntry } from "@moyarich/console-core";
import "@moyarich/console/styles.css";

const PYODIDE_VERSION = "314.0.7";
const PYODIDE_INDEX_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;
const PYODIDE_MODULE_URL = `${PYODIDE_INDEX_URL}pyodide.mjs`;

interface PyodideGlobals {
  set(name: string, value: unknown): void;
}

interface PyodideRuntime {
  globals: PyodideGlobals;
  loadPackage(name: string): Promise<void>;
  runPythonAsync(code: string): Promise<unknown>;
}

interface PyodideModule {
  loadPyodide(options: { indexURL: string }): Promise<PyodideRuntime>;
}

let runtimePromise: Promise<PyodideRuntime> | undefined;

async function getPyodideRuntime(): Promise<PyodideRuntime> {
  runtimePromise ??= (async () => {
    const pyodideModule = (await import(
      /* @vite-ignore */ PYODIDE_MODULE_URL
    )) as PyodideModule;

    const runtime = await pyodideModule.loadPyodide({
      indexURL: PYODIDE_INDEX_URL,
    });

    await runtime.loadPackage("tqdm");
    return runtime;
  })();

  return runtimePromise;
}

const PYTHON_SOURCE = `
import asyncio
from tqdm import tqdm

# Pyodide does not provide Python threading in this configuration.
# Disabling tqdm's optional monitor avoids TqdmMonitorWarning.
tqdm.monitor_interval = 0

class BrowserTqdmStream:
    encoding = "utf-8"

    def write(self, text):
        text = str(text)
        emit_tqdm_chunk(text)
        return len(text)

    def flush(self):
        pass

    def isatty(self):
        return True

stream = BrowserTqdmStream()

async def run_tqdm_demo():
    for _ in tqdm(
        range(100),
        desc="Downloading",
        unit="item",
        mininterval=0,
        miniters=1,
        ncols=88,
        ascii=False,
        file=stream,
    ):
        await asyncio.sleep(0.04)

    emit_stdout_chunk("Python task complete\\n")

await run_tqdm_demo()
`;

type RunStatus = "idle" | "loading" | "running" | "done" | "error";

function PyodideTqdmProgressExample(args: ConsoleTerminalModeProps) {
  const [messages, setMessages] = useState<ConsoleStdoutEntry[]>([]);
  useEffect(() => {
    setMessages(
      (args.messages ?? []).map((entry) =>
        typeof entry === "string"
          ? { data: entry, stream: "stdout" as const }
          : entry,
      ),
    );
  }, [args.messages]);
  const [status, setStatus] = useState<RunStatus>("idle");
  const runIdRef = useRef(0);

  const run = async () => {
    const runId = ++runIdRef.current;
    let sequence = 0;

    const append = (data: string, stream: ConsoleStdoutEntry["stream"]) => {
      if (!data) {
        return;
      }

      sequence += 1;
      setMessages((current) => [
        ...current,
        {
          id: `pyodide-${runId}-${stream ?? "output"}-${sequence}`,
          data,
          stream,
        },
      ]);
    };

    setMessages([]);
    setStatus("loading");

    try {
      const runtime = await getPyodideRuntime();

      runtime.globals.set("emit_tqdm_chunk", (text: string) => {
        append(text, "stderr");
      });
      runtime.globals.set("emit_stdout_chunk", (text: string) => {
        append(text, "stdout");
      });

      setStatus("running");
      await runtime.runPythonAsync(PYTHON_SOURCE);
      setStatus("done");
    } catch (error) {
      append(
        `Pyodide error: ${error instanceof Error ? error.message : String(error)}\n`,
        "stderr",
      );
      setStatus("error");
    }
  };

  const isRunning = status === "loading" || status === "running";

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div className="button-row">
        <button
          className="story-button"
          type="button"
          onClick={() => void run()}
          disabled={isRunning}
        >
          {status === "loading"
            ? "Loading Pyodide + tqdm..."
            : status === "running"
              ? "Streaming tqdm..."
              : "Run live tqdm progress"}
        </button>

        <button
          className="story-button"
          type="button"
          onClick={() => setMessages([])}
          disabled={isRunning || messages.length === 0}
        >
          Clear
        </button>
      </div>

      <Console {...args} messages={messages} onClear={() => setMessages([])} />
    </div>
  );
}

const meta = {
  component: Console,
  args: {
    mode: "terminal",
    onClear: () => undefined,
    style: { height: 360, minHeight: 240, maxHeight: 640 },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<ConsoleTerminalModeProps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PyodideTqdmBrowserRuntime: Story = {
  render: (args) => <PyodideTqdmProgressExample {...args} />,
  args: {
    title: "Pyodide + tqdm",
    subtitle:
      "Live tqdm carriage-return writes streamed directly into the console",
    style: { height: 420, minHeight: 240, maxHeight: 720 },
    messages: [],
  },
  argTypes: {
    messages: { control: "object" },
    onClear: { control: false },
    mode: { control: false },
  },
};
