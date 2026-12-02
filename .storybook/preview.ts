import type { Preview } from "@storybook/react-vite";
import "@moyarich/console/styles.css";
import "./preview.css";

const preview: Preview = {
  parameters: {
    layout: "padded",
    controls: { expanded: true },
  },
};

export default preview;
