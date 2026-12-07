import { useArgs } from "storybook/preview-api";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Console,
  createConsoleFormatters,
  type ConsoleMessageModeProps,
} from "@moyarich/console";

function RegionalFormatting({
  args,
  setLocale,
}: {
  args: ConsoleMessageModeProps;
  setLocale: (locale: string) => void;
}) {
  const locale = args.locale ?? "en-US";
  const f = createConsoleFormatters(locale);
  const sample = new Date("2026-10-28T12:00:00Z");
  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 850 }}>
      <label>
        Formatting locale{" "}
        <select
          className="story-select"
          value={locale}
          onChange={(event) => setLocale(event.target.value)}
        >
          <option value="en-US">English (US)</option>
          <option value="de-DE">Deutsch (Deutschland)</option>
          <option value="fr-FR">Français (France)</option>
          <option value="ar-EG">العربية (مصر)</option>
        </select>
      </label>
      <Console
        {...args}
        messages={[
          {
            id: "formatted",
            method: "info",
            depth: 0,
            data: [
              {
                formattedNumber: f.number(1234567.89),
                formattedDate: f.date(sample, {
                  dateStyle: "long",
                  timeZone: "UTC",
                }),
                formattedRelativeTime: f.relativeTime(-2, "hours"),
              },
            ],
          },
        ]}
      />
      <p>
        Display formatting uses Intl; original application data is not mutated.
      </p>
    </div>
  );
}
const meta = {
  component: Console,
  render: function Render(args) {
    const [, updateArgs] = useArgs<ConsoleMessageModeProps>();
    return (
      <RegionalFormatting
        args={args}
        setLocale={(locale) => updateArgs({ locale })}
      />
    );
  },
  args: { locale: "en-US", style: { minHeight: 290 } },
  argTypes: { messages: { control: false } },
} satisfies Meta<ConsoleMessageModeProps>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Regions: Story = {};
