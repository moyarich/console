import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ConsoleMessageModeProps } from "@moyarich/console";
import {
  Minimize2,
  PanelBottom,
  PanelLeft,
  PanelRight,
  PanelTop,
} from "lucide-react";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { Console } from "@moyarich/console";
import type { ConsoleMessageData } from "@moyarich/console-core";
import {
  createResizableConsoleAddon,
  type ConsoleResizeDirection,
} from "@moyarich/console-addon-resizable/react";
import { MonacoEditor } from "../../../../apps/playground/src/components/MonacoEditor";

type DockPosition = "top" | "right" | "bottom" | "left";

const DOCK_OPTIONS = [
  { position: "top", label: "Top", icon: PanelTop },
  { position: "right", label: "Right", icon: PanelRight },
  { position: "bottom", label: "Bottom", icon: PanelBottom },
  { position: "left", label: "Left", icon: PanelLeft },
] as const;

const initialMessages: ConsoleMessageData[] = [
  {
    id: "run",
    method: "info",
    depth: 0,
    data: ["Running src/App.tsx"],
  },
  {
    id: "log",
    method: "log",
    depth: 0,
    data: ["Counter initialized", { count: 0, ready: true }],
  },
  {
    id: "warn",
    method: "warn",
    depth: 0,
    data: ["Development mode is enabled"],
  },
  {
    id: "done",
    method: "log",
    depth: 0,
    data: ["Build completed in 184 ms"],
  },
];

const initialSource = `import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  console.log("Counter initialized", {
    count,
    ready: true,
  });

  return (
    <button className="story-button" onClick={() => setCount((value) => value + 1)}>
      Count: {count}
    </button>
  );
}
`;

const darkResizeTheme = {
  "--mr-console-resize-separator-line-background-color": "#30363d",
  "--mr-console-resize-separator-hover-line-background-color": "#6e7681",
  "--mr-console-resize-separator-active-line-background-color": "#58a6ff",
  "--mr-console-resize-separator-grip-color": "#8b949e",
  "--mr-console-resize-separator-active-grip-color": "#58a6ff",
  "--mr-console-resize-separator-grip-border": "1px solid #3d444d",
  "--mr-console-resize-separator-grip-background-color": "#21262d",
  "--mr-console-resize-separator-grip-border-radius": "999px",
  "--mr-console-resize-separator-grip-box-shadow":
    "0 2px 8px rgb(0 0 0 / 0.28)",
} as CSSProperties;

function isHorizontalDock(dock: DockPosition) {
  return dock === "left" || dock === "right";
}

function EditorShell(args: ConsoleMessageModeProps) {
  const workspaceRef = useRef<HTMLDivElement>(null);
  const [workspaceSize, setWorkspaceSize] = useState({
    width: 1100,
    height: 628,
  });
  useEffect(() => {
    const workspace = workspaceRef.current;
    if (!workspace) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry)
        setWorkspaceSize({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        });
    });
    observer.observe(workspace);
    return () => observer.disconnect();
  }, []);
  const [dock, setDock] = useState<DockPosition>("bottom");
  const [minimized, setMinimized] = useState(false);
  const [source, setSource] = useState(initialSource);
  const [messages, setMessages] =
    useState<ConsoleMessageData[]>(initialMessages);

  const effectiveDock =
    workspaceSize.width < 600 && isHorizontalDock(dock) ? "bottom" : dock;
  const horizontalDock = isHorizontalDock(effectiveDock);
  const resizeDirection: ConsoleResizeDirection = horizontalDock
    ? "horizontal"
    : "vertical";

  const resizableAddon = useMemo(
    () =>
      createResizableConsoleAddon({
        direction: resizeDirection,
        defaultWidth: 390,
        defaultHeight: 250,
        minWidth: 220,
        minHeight: 150,
        maxWidth: Math.max(220, Math.min(620, workspaceSize.width - 220)),
        maxHeight: Math.max(150, Math.min(520, workspaceSize.height - 220)),
        horizontalEdge: effectiveDock === "right" ? "start" : "end",
        verticalEdge: effectiveDock === "bottom" ? "start" : "end",
        style: darkResizeTheme,
      }),
    [effectiveDock, resizeDirection, workspaceSize],
  );

  const consolePane = minimized ? (
    <button
      className="story-button"
      key="console"
      type="button"
      onClick={() => setMinimized(false)}
      style={{
        display: "flex",
        width: horizontalDock ? 38 : "100%",
        height: horizontalDock ? "100%" : 38,
        minWidth: horizontalDock ? 38 : 0,
        minHeight: horizontalDock ? 0 : 38,
        alignItems: "center",
        justifyContent: "center",
        border: 0,
        padding: 0,
        background: "#161b22",
        color: "#c9d1d9",
        cursor: "pointer",
        fontFamily: "system-ui, sans-serif",
        fontSize: 12,
        fontWeight: 700,
        writingMode: horizontalDock ? "vertical-rl" : undefined,
      }}
      aria-label="Restore console"
      title="Restore console"
    >
      Console
    </button>
  ) : (
    <Console
      key="console"
      {...args}
      messages={messages}
      addons={[resizableAddon]}
      onClear={() => setMessages([])}
      subtitle={args.subtitle ?? `Docked to ${effectiveDock}`}
      style={{
        width: "100%",
        height: "100%",
        minWidth: 0,
        minHeight: 0,
        borderRadius: 0,
        ...args.style,
      }}
      panelActions={[
        ...DOCK_OPTIONS.map(({ position, label, icon: Icon }) => ({
          id: `dock-${position}`,
          label: `Dock ${label.toLowerCase()}`,
          icon: <Icon size={14} aria-hidden="true" />,
          disabled: position === effectiveDock,
          onSelect: () => {
            setDock(position);
            setMinimized(false);
          },
        })),
        {
          id: "minimize",
          label: "Minimize console",
          icon: <Minimize2 size={14} aria-hidden="true" />,
          separatorBefore: true,
          onSelect: () => setMinimized(true),
        },
      ]}
    />
  );

  const editorPane = (
    <div
      key="editor"
      style={{
        display: "grid",
        gridTemplateRows: "34px minmax(0, 1fr)",
        width: "100%",
        height: "100%",
        minWidth: 0,
        minHeight: 0,
        overflow: "hidden",
        background: "#0d1117",
      }}
    >
      <div
        style={{
          display: "flex",
          minWidth: 0,
          alignItems: "center",
          borderBottom: "1px solid #21262d",
          padding: "0 12px",
          color: "#8b949e",
          fontFamily: "system-ui, sans-serif",
          fontSize: 12,
        }}
      >
        TypeScript React
      </div>

      <div
        style={{
          width: "100%",
          height: "100%",
          minWidth: 0,
          minHeight: 0,
          overflow: "hidden",
        }}
      >
        <MonacoEditor
          path="src/App.tsx"
          language="typescript"
          value={source}
          width="100%"
          height="100%"
          theme="vs-dark"
          onChange={(value) => setSource(value ?? "")}
          options={{
            automaticLayout: true,
            fontSize: 13,
            minimap: { enabled: false },
            padding: { top: 14 },
            scrollBeyondLastLine: false,
            tabSize: 2,
          }}
        />
      </div>
    </div>
  );

  const minimizedTrack = "38px";
  const workspaceStyle =
    effectiveDock === "left"
      ? {
          gridTemplateColumns: `${minimized ? minimizedTrack : "auto"} minmax(0, 1fr)`,
          gridTemplateRows: "minmax(0, 1fr)",
        }
      : effectiveDock === "right"
        ? {
            gridTemplateColumns: `minmax(0, 1fr) ${minimized ? minimizedTrack : "auto"}`,
            gridTemplateRows: "minmax(0, 1fr)",
          }
        : effectiveDock === "top"
          ? {
              gridTemplateColumns: "minmax(0, 1fr)",
              gridTemplateRows: `${minimized ? minimizedTrack : "auto"} minmax(0, 1fr)`,
            }
          : {
              gridTemplateColumns: "minmax(0, 1fr)",
              gridTemplateRows: `minmax(0, 1fr) ${minimized ? minimizedTrack : "auto"}`,
            };

  const panes =
    effectiveDock === "left" || effectiveDock === "top"
      ? [consolePane, editorPane]
      : [editorPane, consolePane];

  return (
    <div
      style={
        {
          display: "grid",
          gridTemplateRows: "44px minmax(0, 1fr)",
          boxSizing: "border-box",
          width: "100%",
          height: "min(720px, calc(100vh - 48px))",
          minHeight: 460,
          overflow: "hidden",
          border: "1px solid #30363d",
          borderRadius: 10,
          background: "#0d1117",
          boxShadow: "0 16px 40px rgb(0 0 0 / 0.18)",
          "--mr-console-color-scheme": "dark",
          "--mr-console-context-menu-color-scheme": "dark",
        } as CSSProperties
      }
    >
      <div
        style={{
          display: "flex",
          minWidth: 0,
          alignItems: "center",
          gap: 8,
          overflowX: "auto",
          borderBottom: "1px solid #30363d",
          padding: "0 10px",
          background: "#161b22",
          color: "#c9d1d9",
          fontFamily: "system-ui, sans-serif",
          fontSize: 12,
        }}
      >
        <strong style={{ marginRight: "auto", whiteSpace: "nowrap" }}>
          src/App.tsx
        </strong>

        <button
          className="story-button"
          type="button"
          style={{
            background: "#21262d",
            color: "#e6edf3",
            border: "1px solid #3d444d",
            borderRadius: 6,
            padding: "5px 12px",
            font: "inherit",
            cursor: "pointer",
          }}
          onClick={() => {
            setMessages(initialMessages);
            setMinimized(false);
          }}
        >
          Run
        </button>
      </div>

      <div
        ref={workspaceRef}
        style={{
          display: "grid",
          width: "100%",
          height: "100%",
          minWidth: 0,
          minHeight: 0,
          overflow: "hidden",
          ...workspaceStyle,
        }}
      >
        {panes}
      </div>
    </div>
  );
}

const meta = {
  component: Console,
  argTypes: { messages: { control: false }, onClear: { control: false } },
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<ConsoleMessageModeProps>;

export default meta;
type Story = StoryObj<ConsoleMessageModeProps>;

export const DockableEditorShell: Story = {
  render: (args) => (
    <div
      style={{
        width: "100%",
        minWidth: 0,
        minHeight: 0,
        padding: 24,
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      <EditorShell {...args} />
    </div>
  ),
  args: {
    autoScroll: false,
    title: "Console",
  },
};
