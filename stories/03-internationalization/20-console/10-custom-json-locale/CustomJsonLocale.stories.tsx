import type { Meta, StoryObj } from "@storybook/react-vite";
import { Console, type ConsoleMessageModeProps } from "@moyarich/console";
import en from "../../../../packages/console/src/locales/en.json";

const meta = {
  component: Console,
  args: {
    locale: "de-DE",
    translations: {
      ...en,
      title: "Protokoll",
      actions: "Konsolenaktionen",
      clear: "Konsole leeren",
    },
    messages: [
      {
        id: "json-locale",
        method: "info",
        depth: 0,
        data: ["This log payload remains unchanged."],
      },
    ],
    onClear: () => undefined,
    style: { minHeight: 280 },
  },
} satisfies Meta<ConsoleMessageModeProps>;

export default meta;
type Story = StoryObj<typeof meta>;
export const CustomJson: Story = {};
