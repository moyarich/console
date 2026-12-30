import { useMemo } from "react";
import { useArgs } from "storybook/preview-api";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Console, type ConsoleMessageModeProps } from "@moyarich/console";
import { createConsoleSelectionAddon } from "@moyarich/console-addon-selection/react";

function LocalizedSelection({
  args,
  setLocale,
}: {
  args: ConsoleMessageModeProps;
  setLocale: (locale: string) => void;
}) {
  const locale = args.locale ?? "fr-CA";
  const addon = useMemo(
    () => createConsoleSelectionAddon({ locale }),
    [locale],
  );
  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 800 }}>
      <label>
        Addon language{" "}
        <select
          className="story-select"
          value={locale}
          onChange={(e) => setLocale(e.target.value)}
        >
          <option value="en">English</option>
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
      <LocalizedSelection
        args={args}
        setLocale={(locale) => updateArgs({ locale })}
      />
    );
  },
  args: {
    locale: "fr-CA",
    messages: [
      {
        id: "selection-1",
        method: "log",
        depth: 0,
        data: ["Right-click the message to toggle selection"],
      },
    ],
    style: { height: 330, width: "100%" },
  },
} satisfies Meta<ConsoleMessageModeProps>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Localized: Story = {};
