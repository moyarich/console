import { useMemo, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Console, type ConsoleMessageModeProps, type ConsoleAddon } from "@moyarich/console";

function ReadyEventsExample(args: Pick<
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
  const [terminal, setTerminal] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [presentation, setPresentation] = useState(false);
  const [events, setEvents] = useState<string[]>([]);
  const [throwOnReady, setThrowOnReady] = useState(false);
  const [throwOnError, setThrowOnError] = useState(false);
  const addon = useMemo<ConsoleAddon>(
    () => ({ id: "healthy", activate: () => () => {} }),
    [],
  );
  return (
    <div>
      <div className="story-toolbar" role="group" aria-label="Story controls">
        <button className="story-button" type="button" onClick={() => setTerminal((v) => !v)}>
          Switch mode
        </button>
        <button className="story-button" type="button" onClick={() => setEnabled((v) => !v)}>
          Toggle addon
        </button>
        <button className="story-button" type="button" onClick={() => setPresentation((v) => !v)}>
          Toggle presentation
        </button>
        <button className="story-button" type="button" onClick={() => setThrowOnReady((v) => !v)}>
          Toggle ready failure
        </button>
        <button className="story-button" type="button" onClick={() => setThrowOnError((v) => !v)}>
          Toggle error observer failure
        </button>
      </div>
      {terminal ? (
        <Console
          {...args}
          mode="terminal"
          messages={["hello"]}
          showHeader={!presentation}
          addons={[addon]}
          disabledAddonIds={enabled ? [] : ["healthy"]}
          onReady={({ mode, snapshot }) => {
            if (throwOnReady) throw new Error("ready observer failed");
            setEvents((current) => [
              ...current,
              `ready:${mode}:${snapshot.mode}`,
            ]);
          }}
          onError={(error, { phase }) => {
            setEvents((current) => [
              ...current,
              `error:${phase}:${String(error)}`,
            ]);
            if (throwOnError) throw new Error("error observer failed");
          }}
        />
      ) : (
        <Console
          {...args}
          messages={[]}
          showHeader={!presentation}
          addons={[addon]}
          disabledAddonIds={enabled ? [] : ["healthy"]}
          onReady={({ mode, snapshot }) => {
            if (throwOnReady) throw new Error("ready observer failed");
            setEvents((current) => [
              ...current,
              `ready:${mode}:${snapshot.mode}`,
            ]);
          }}
          onError={(error, { phase }) => {
            setEvents((current) => [
              ...current,
              `error:${phase}:${String(error)}`,
            ]);
            if (throwOnError) throw new Error("error observer failed");
          }}
        />
      )}
      <output aria-label="Ready events">{events.join(" | ")}</output>
    </div>
  );
}
const meta = {
  component: Console,
  render: (args) => (
    <ReadyEventsExample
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
export const ReadyEvents: Story = {};
