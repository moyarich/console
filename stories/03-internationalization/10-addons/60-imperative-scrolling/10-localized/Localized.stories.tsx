import { useMemo } from "react";
import { useArgs } from "storybook/preview-api";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Console, type ConsoleMessageModeProps } from "@moyarich/console";
import { createImperativeScrollingAddon } from "@moyarich/console-addon-imperative-scrolling";

function LocalizedAddon({
  args,
  setLocale,
}: {
  args: ConsoleMessageModeProps;
  setLocale: (locale: string) => void;
}) {
  const locale = args.locale ?? "es-MX";
  const addon = useMemo(
    () => createImperativeScrollingAddon({ locale }),
    [locale],
  );
  return (
    <div style={{ display: "grid", gap: 12, width: 780, maxWidth: "94vw" }}>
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
    const [, updateArgs] = useArgs<ConsoleMessageModeProps>();
    return (
      <LocalizedAddon
        args={args}
        setLocale={(locale) => updateArgs({ locale })}
      />
    );
  },
  args: {
    locale: "es-MX",
    messages: [
      {
        id: "message-1",
        method: "info",
        depth: 0,
        data: ["Message content is preserved"],
      },
    ],
    style: { width: "100%", height: 330 },
  },
} satisfies Meta<ConsoleMessageModeProps>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Localized: Story = {};
