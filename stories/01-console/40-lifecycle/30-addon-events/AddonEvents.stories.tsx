import { useMemo, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Console, type ConsoleMessageModeProps,
  type ConsoleAddon,
  type ConsoleMessageData,
} from "@moyarich/console";

const messages: ConsoleMessageData[] = [
  {
    method: "info",
    depth: 0,
    data: ["Toggle or replace an addon to observe its lifecycle."],
  },
];

function AddonEventsExample(args: Pick<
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
  const [enabled, setEnabled] = useState(true);
  const [replace, setReplace] = useState(false);
  const [events, setEvents] = useState<string[]>([]);
  const [scopedErrors, setScopedErrors] = useState<string[]>([]);
  const [subscriptions, setSubscriptions] = useState<string[]>([]);
  const [failing, setFailing] = useState(false);
  const [disposalFails, setDisposalFails] = useState(false);
  const first = useMemo<ConsoleAddon>(
    () => ({
      id: "example",
      activate: (host) => {
        const subscription = host.services.subscribe(() => {});
        setSubscriptions((current) => [...current, "first:subscribe"]);
        return () => {
          subscription.dispose();
          setSubscriptions((current) => [...current, "first:dispose"]);
        };
      },
    }),
    [],
  );
  const replacement = useMemo<ConsoleAddon>(
    () => ({
      id: "example",
      activate: (host) => {
        const subscription = host.services.subscribe(() => {});
        setSubscriptions((current) => [...current, "replacement:subscribe"]);
        return () => {
          subscription.dispose();
          setSubscriptions((current) => [...current, "replacement:dispose"]);
        };
      },
    }),
    [],
  );
  const failingAddon = useMemo<ConsoleAddon>(
    () => ({
      id: "failing",
      activate: () => {
        throw new Error("activation failed");
      },
    }),
    [],
  );
  const disposalAddon = useMemo<ConsoleAddon>(
    () => ({
      id: "disposal",
      activate: () => () => {
        throw new Error("disposal failed");
      },
    }),
    [],
  );
  const addons = useMemo(
    () => [
      replace ? replacement : first,
      ...(failing ? [failingAddon] : []),
      ...(disposalFails ? [disposalAddon] : []),
    ],
    [
      replace,
      replacement,
      first,
      failing,
      failingAddon,
      disposalFails,
      disposalAddon,
    ],
  );
  const disabledAddonIds = useMemo(
    () => (enabled ? [] : ["example"]),
    [enabled],
  );
  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 800 }}>
      <p>
        Activate, disable, or replace addons and inspect the lifecycle
        notifications. Enable the failing addon to report an activation error.
        Enable and then disable the disposal addon to report a cleanup error.
      </p>
      <div className="story-toolbar" role="group" aria-label="Story controls">
        <button
          className="story-button"
          type="button"
          aria-pressed={enabled}
          onClick={() => setEnabled((value) => !value)}
        >
          Toggle addon
        </button>
        <button
          className="story-button"
          type="button"
          aria-pressed={replace}
          onClick={() => setReplace((value) => !value)}
        >
          Replace addon
        </button>
        <button
          className="story-button"
          type="button"
          aria-pressed={failing}
          onClick={() => setFailing((value) => !value)}
        >
          Toggle failing addon
        </button>
        <button
          className="story-button"
          type="button"
          aria-pressed={disposalFails}
          onClick={() => setDisposalFails((value) => !value)}
        >
          Toggle disposal addon
        </button>
      </div>
      <div>
        Example addon:{" "}
        {enabled ? (replace ? "Replacement" : "Original") : "Disabled"} ·
        Failing addon: {failing ? "Enabled" : "Disabled"} · Disposal addon:{" "}
        {disposalFails ? "Enabled" : "Disabled"}
      </div>
      <Console
        {...args}
        messages={messages}
        addons={addons}
        disabledAddonIds={disabledAddonIds}
        onAddonsReady={({ addonIds, mode }) =>
          setEvents((current) => [
            ...current,
            `${mode}:${addonIds.join(",") || "none"}`,
          ])
        }
        onAddonError={(error, id, phase) =>
          setEvents((current) => [
            ...current,
            `error:${id}:${phase}:${String(error)}`,
          ])
        }
        onError={(error, context) =>
          setScopedErrors((current) => [
            ...current,
            `${context.phase}:${context.addonId}:${String(error)}`,
          ])
        }
      />
      <section style={{ overflowWrap: "anywhere" }}>
        <h3>Addon lifecycle events</h3>
        <output aria-label="Addon lifecycle events">
          {events.join(" | ")}
        </output>
        <h3>Scoped addon errors</h3>
        <output aria-label="Scoped addon errors">
          {scopedErrors.join(" | ")}
        </output>
        <h3>Addon subscriptions</h3>
        <output aria-label="Addon subscriptions">
          {subscriptions.join(" | ")}
        </output>
      </section>
    </div>
  );
}

const meta = {
  component: Console,
  render: (args) => (
    <AddonEventsExample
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
    disabledAddonIds: { control: false },
    output: { control: false },
    error: { control: false },
  },
} satisfies Meta<ConsoleMessageModeProps>;
export default meta;
type Story = StoryObj<typeof meta>;
export const AddonEvents: Story = {};
