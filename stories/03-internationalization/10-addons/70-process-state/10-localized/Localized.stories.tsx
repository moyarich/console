import { useMemo } from "react";
import { useArgs } from "storybook/preview-api";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Console, type ConsoleTerminalModeProps } from "@moyarich/console";
import { createConsoleProcessStateAddon } from "@moyarich/console-addon-process-state/react";

function LocalizedProcessState({
  args,
  setLocale,
}: {
  args: ConsoleTerminalModeProps;
  setLocale: (locale: string) => void;
}) {
  const locale = args.locale ?? "pt-BR";
  const addon = useMemo(
    () =>
      createConsoleProcessStateAddon({
        indicator: { locale, showCleared: true },
      }),
    [locale],
  );
  return (
    <div style={{ display: "grid", gap: 12, width: 760, maxWidth: "95vw" }}>
      <label>
        Addon language{" "}
        <select
          className="story-select"
          value={locale}
          onChange={(event) => setLocale(event.target.value)}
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
    const [, updateArgs] = useArgs<ConsoleTerminalModeProps>();
    return (
      <LocalizedProcessState
        args={args}
        setLocale={(locale) => updateArgs({ locale })}
      />
    );
  },
  args: {
    mode: "terminal",
    locale: "pt-BR",
    messages: ["Starting process..."],
    style: { width: "100%", height: 300 },
  },
} satisfies Meta<ConsoleTerminalModeProps>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Localized: Story = {};
