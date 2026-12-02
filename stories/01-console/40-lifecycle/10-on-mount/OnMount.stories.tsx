import { useCallback, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Console, type ConsoleMessageModeProps,
  type ConsoleHandle,
  type ConsoleMode,
} from "@moyarich/console";

const messages = [
  {
    id: "mounted",
    method: "info" as const,
    depth: 0,
    data: ["Console mounted successfully"],
  },
];

function MountCallbackExample(args: Pick<
    ConsoleMessageModeProps,
    "title"
    | "subtitle"
    | "style"
    | "locale"
    | "dir"
    | "translations"
    | "autoScroll"
    | "outputOverflow"
    | "emptyMessage"
    | "className"
    | "outputLabel"
    | "announcementMode"
    | "virtualize"
    | "showClearButton"
  >) {
  const [events, setEvents] = useState<string[]>([]);
  const [mounted, setMounted] = useState(true);
  const [mode, setMode] = useState<ConsoleMode>("console");
  const [alternateCallback, setAlternateCallback] = useState(false);
  const [presentation, setPresentation] = useState(false);
  const onMount = useCallback((handle: ConsoleHandle) => {
    setEvents((current) => [...current, "mounted"]);
    handle.scrollToBottom();
    return () => setEvents((current) => [...current, "unmounted"]);
  }, []);

  const onMountReplacement = useCallback((handle: ConsoleHandle) => {
    setEvents((current) => [...current, "replacement mounted"]);
    handle.scrollToBottom();
    return () => setEvents((current) => [...current, "replacement unmounted"]);
  }, []);

  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 800 }}>
      <div className="story-toolbar" role="group" aria-label="Story controls">
        <button className="story-button" type="button" onClick={() => setMounted((current) => !current)}>
          {mounted ? "Unmount Console" : "Mount Console"}
        </button>
        <button className="story-button"
          type="button"
          onClick={() =>
            setMode((current) => (current === "console" ? "terminal" : "console"))
          }
        >
          Switch mode
        </button>
        <button className="story-button"
          type="button"
          onClick={() => setAlternateCallback((value) => !value)}
        >
          Replace callback
        </button>
        <button className="story-button" type="button" onClick={() => setPresentation((value) => !value)}>
          Toggle presentation
        </button>
      </div>
      {mounted &&
        (mode === "terminal" ? (
          <Console
            {...args}
            mode="terminal"
            showHeader={!presentation}
            onMount={alternateCallback ? onMountReplacement : onMount}
            messages={["Console mounted successfully"]}
          />
        ) : (
          <Console
            {...args}
            onMount={alternateCallback ? onMountReplacement : onMount}
            showHeader={!presentation}
            messages={messages}
          />
        ))}
      <output aria-label="Mount events">{events.join(", ")}</output>
    </div>
  );
}

const meta = {
  component: Console,
  render: (args) => (
    <MountCallbackExample
      title={args.title}
      subtitle={args.subtitle}
      style={args.style}
      locale={args.locale}
      dir={args.dir}
      translations={args.translations}
      autoScroll={args.autoScroll}
      outputOverflow={args.outputOverflow}
      emptyMessage={args.emptyMessage}
      className={args.className}
      outputLabel={args.outputLabel}
      announcementMode={args.announcementMode}
      virtualize={args.virtualize}
      showClearButton={args.showClearButton}
    />
  ),
  argTypes: {
    messages: { control: false },
    showHeader: { control: false },
    disabledAddonIds: { control: false },
    output: { control: false },
    error: { control: false },
  },
} satisfies Meta<ConsoleMessageModeProps>;
export default meta;
type Story = StoryObj<typeof meta>;
export const OnMount: Story = {};
