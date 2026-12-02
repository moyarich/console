import type { Preview } from "@storybook/react-vite";
import "@moyarich/console/styles.css";
import "./preview.css";
import { enhanceConsoleArgTypes } from "./console-arg-types";

const preview: Preview = {
  argTypesEnhancers: [enhanceConsoleArgTypes],
  parameters: {
    layout: "padded",
    controls: { expanded: true },
  },
};

export default preview;
