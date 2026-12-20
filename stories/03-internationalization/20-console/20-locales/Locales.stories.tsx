import { useArgs } from "storybook/preview-api";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Console, type ConsoleMessageModeProps } from "@moyarich/console";
import type { ConsoleMessageData } from "@moyarich/console-core";

const messages: ConsoleMessageData[] = [
  { method: "log", depth: 0, data: ["Application started", { ready: true }] },
  { method: "warn", depth: 0, data: ["Connection retry scheduled"] },
];

function LocalesExample({
  args,
  updateArgs,
}: {
  args: ConsoleMessageModeProps;
  updateArgs: (args: Partial<ConsoleMessageModeProps>) => void;
}) {
  const locale = args.locale ?? "es-MX";
  const custom = args.translations !== undefined;

  return (
    <div style={{ display: "grid", gap: 12, width: "100%", maxWidth: 850 }}>
      <label>
        Locale{" "}
        <select
          className="story-select"
          value={locale}
          onChange={(event) => updateArgs({ locale: event.target.value })}
        >
          <option value="en">English</option>
          <option value="es-MX">Español (México)</option>
          <option value="fr-CA">Français (Canada)</option>
          <option value="pt-BR">Português (Brasil)</option>
          <option value="pt-PT">Português (Portugal)</option>
          <option value="de">Deutsch (English fallback)</option>
        </select>
      </label>
      <label>
        <input
          className="story-input"
          type="checkbox"
          checked={custom}
          onChange={(event) =>
            updateArgs({
              translations: event.target.checked
                ? { actions: "My custom actions", clear: "Remove output" }
                : undefined,
            })
          }
        />
        Override action labels
      </label>
      <Console {...args} onClear={() => updateArgs({ messages: [] })} />
    </div>
  );
}

const meta = {
  component: Console,
  render: function Render(args) {
    const [, updateArgs] = useArgs<ConsoleMessageModeProps>();
    return <LocalesExample args={args} updateArgs={updateArgs} />;
  },
  args: {
    locale: "es-MX",
    messages,
    style: { width: "100%", minHeight: 300 },
  },
  argTypes: { onClear: { control: false } },
} satisfies Meta<ConsoleMessageModeProps>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Locales: Story = {};
