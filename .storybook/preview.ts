import type { Preview } from "@storybook/react-vite";
import "./preview.css";

const preview: Preview = {
  parameters: {
    layout: "padded",
    controls: { expanded: true },
    options: {
      storySort: (a, b) =>
        a.importPath.localeCompare(b.importPath, "en", { numeric: true }) ||
        a.id.localeCompare(b.id, "en", { numeric: true }),
    },
  },
};

export default preview;
