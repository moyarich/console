import { useMemo } from "react";
import { useArgs } from "storybook/preview-api";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Console, type ConsoleMessageModeProps } from "@moyarich/console";
import type { ConsoleMessageData } from "@moyarich/console-core";
import {
  createConsoleFilteringAddon,
  createConsoleFilteringController,
} from "@moyarich/console-addon-filtering/react";

const entries: ConsoleMessageData[] = [
  {
    id: "a",
    method: "info",
    depth: 0,
    source: "app",
    data: ["Request complete"],
  },
  {
    id: "b",
    method: "error",
    depth: 0,
    source: "api",
    data: ["Request failed"],
  },
];

function LocalizedFiltering({
  args,
  setLocale,
}: {
  args: ConsoleMessageModeProps;
  setLocale: (locale: string) => void;
}) {
  const locale = args.locale ?? "es-MX";
  const controller = useMemo(() => createConsoleFilteringController(), []);
  const addon = useMemo(
    () => createConsoleFilteringAddon({ controller, controls: { locale } }),
    [locale, controller],
  );
  return (
    <div style={{ display: "grid", gap: 12, width: 760, maxWidth: "95vw" }}>
      <label>
        Locale{" "}
        <select
          className="story-select"
          value={locale}
          onChange={(event) => setLocale(event.target.value)}
        >
          <option value="en-US">English</option>
          <option value="es-MX">Español</option>
          <option value="fr-CA">Français</option>
          <option value="pt-BR">Português (Brasil)</option>
          <option value="pt-PT">Português (Portugal)</option>
        </select>
      </label>
      <Console {...args} addons={[addon]} />
    </div>
  );
}

const meta = {
  component: Console,
  render: function Render(args) {
    const [, updateArgs] = useArgs<ConsoleMessageModeProps>();
    return (
      <LocalizedFiltering
        args={args}
        setLocale={(locale) => updateArgs({ locale })}
      />
    );
  },
  args: {
    locale: "es-MX",
    messages: entries,
    style: { height: 340, width: "100%" },
  },
} satisfies Meta<ConsoleMessageModeProps>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Localized: Story = {};
